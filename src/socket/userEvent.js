// socket/userEvents.js
function registerUserEvents(io, socket) {
    console.log(`📝 Registering events for user: ${socket.data.userId}`);
    
    // Send message event
    socket.on('sendMessage', (data) => {
        try {
            const { toUserId, message } = data;
            
            console.log(`📤 Message from ${socket.data.userId} to ${toUserId}`);
            console.log(`📝 Message content: ${message}`);
            
            // Emit the message to the specific user
            io.to(`user_${toUserId}`).emit('receiveMessage', {
                fromUserId: socket.data.userId,
                message,
                timestamp: new Date().toISOString(),
            });
            
            console.log(`✅ Message sent to user_${toUserId} room`);
        } catch (error) {
            console.error('❌ Error in sendMessage:', error);
        }
    });

    // Typing indicator
    socket.on('typing', (data) => {
        try {
            const { toUserId } = data;
            console.log(`⌨️ User ${socket.data.userId} is typing to ${toUserId}`);
            
            io.to(`user_${toUserId}`).emit('userTyping', {
                fromUserId: socket.data.userId,
            });
        } catch (error) {
            console.error('❌ Error in typing event:', error);
        }
    });

    // Stop typing indicator
    socket.on('stopTyping', (data) => {
        try {
            const { toUserId } = data;
            console.log(`⌨️ User ${socket.data.userId} stopped typing to ${toUserId}`);
            
            io.to(`user_${toUserId}`).emit('userStoppedTyping', {
                fromUserId: socket.data.userId,
            });
        } catch (error) {
            console.error('❌ Error in stopTyping event:', error);
        }
    });

    // Optional: Handle message read receipts
    socket.on('messageRead', (data) => {
        try {
            const { toUserId, messageId } = data;
            
            io.to(`user_${toUserId}`).emit('messageReadReceipt', {
                fromUserId: socket.data.userId,
                messageId,
                readAt: new Date().toISOString(),
            });
            
            console.log(`✅ Read receipt sent for message ${messageId}`);
        } catch (error) {
            console.error('❌ Error in messageRead event:', error);
        }
    });
}

module.exports = { registerUserEvents };