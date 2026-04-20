const { ChatMessage } = require('../models/index');
const { setCrowd } = require('../routes/map');

const crowdZones = ["Entrance", "Reception", "ZoneA", "ZoneB", "ZoneC", "Canteen", "Washroom1", "Washroom2", "MentorZone", "HelpDesk"];

module.exports = (io) => {
  let crowdData = {};

  const simulateCrowd = () => {
    // Basic simulation: random values 10-40, spikes based on logic could be added here
    const hour = new Date().getHours();
    crowdZones.forEach(zone => {
      let base = 20 + Math.random() * 20; // 20 - 40
      // simple mock schedule logic (e.g. 1PM Lunch in Canteen)
      if (zone === 'Canteen' && hour >= 12 && hour <= 14) base += 50; 
      if (zone.startsWith('Zone') && hour >= 10 && hour <= 18) base += 30; // Hack time
      
      crowdData[zone] = Math.min(100, Math.floor(base + (Math.random() * 10 - 5))); 
    });
    setCrowd(crowdData);
    io.emit('crowd-update', crowdData);
  };

  // Run simulation every 8 seconds
  setInterval(simulateCrowd, 8000);

  io.on('connection', (socket) => {
    console.log('New client connected', socket.id);

    // Initial crowd state
    socket.emit('crowd-update', crowdData);

    socket.on('join-room', (roomId) => {
      socket.join(roomId);
    });

    socket.on('join-admin', () => {
      socket.join('admin-room');
    });

    socket.on('send-message', async (data) => {
      // data: { sender, text, teamId }
      try {
        const msg = new ChatMessage({
          sender: data.senderId,
          text: data.text,
          teamId: data.teamId === 'public' ? null : data.teamId
        });
        await msg.save();
        await msg.populate('sender', 'name');

         if (data.teamId === 'public') {
           io.emit('new-message', msg);
         } else {
           io.to(data.teamId).emit('new-message', msg);
         }
      } catch (err) {
        console.error(err);
      }
    });

    socket.on('trigger-sos', (data) => {
      // Broadcast to all admins
      io.to('admin-room').emit('sos-alert', data);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected', socket.id);
    });
  });
};
