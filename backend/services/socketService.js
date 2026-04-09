// Anti-spam rules: max 5 messages per 5 sec
const rateLimitMap = new Map();

export const initSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on('join_chat', (chatId) => {
      socket.join(chatId);
      console.log(`User joined chat: ${chatId}`);
    });

    socket.on('send_message', (data) => {
      const { chatId, senderId, content } = data;
      
      if (!content || typeof content !== 'string') return;
      if (content.trim().length === 0 || content.length > 1000) return;
      
      const profanityRegex = /badword1|badword2/i; 
      if (profanityRegex.test(content)) {
        return socket.emit('error', 'Message contains profanity');
      }

      // Rate limiting
      const now = Date.now();
      const userLimit = rateLimitMap.get(senderId) || { count: 0, startTime: now };
      
      if (now - userLimit.startTime > 5000) {
        userLimit.count = 1;
        userLimit.startTime = now;
      } else {
        userLimit.count += 1;
        if (userLimit.count > 5) {
          return socket.emit('error', 'Sending messages too fast');
        }
      }
      rateLimitMap.set(senderId, userLimit);

      // Emit to room
      io.to(chatId).emit('receive_message', data);
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
};
