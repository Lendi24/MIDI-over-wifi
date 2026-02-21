import midi from 'midi';
import {WebSocketServer} from 'ws';

// Set up a new output and create a virtual port
const output = new midi.output();
output.openVirtualPort('Virtual MIDI Output');

// Create a WebSocket server
const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
    console.log('Client connected');

    // Listen for messages from the client
    ws.on('message', (message) => {
        // Parse the message as JSON or text
        const midiMessage = Object.values(JSON.parse(message));
        
        // Validate input
        console.log(midiMessage)
        
        output.sendMessage(midiMessage); // Send the raw MIDI message
    });

    ws.on('close', () => {
        console.log('Client disconnected');
    });
});

// Graceful exit on process termination
process.on('SIGINT', () => {
    output.closePort();
    output.delete(); // Clean up the output object
    process.exit();
});

console.log('WebSocket server running on ws://localhost:8080');