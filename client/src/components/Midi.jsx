import React, { useEffect, useState } from 'react';
import { useCallback } from 'react';

const MidiConnector = () => {
    const [midiAccess, setMidiAccess] = useState(null);
    const [ws, setWs] = useState(null);
    
    useEffect(() => {
        // Open WebSocket connection
        const webSocket = new WebSocket('ws://192.168.0.246:8080');
        webSocket.onopen = () => {
            console.log('WebSocket connection established')
            console.log('WebSocket readyState:', webSocket.readyState);
            setWs(webSocket);
        };

  
        return () => {
            // Clean up WebSocket and MIDI access
            webSocket.close();
            if (midiAccess) {
                midiAccess.disconnect();
            }
        };
    }, []);

    useEffect(() => {
        if (!ws) return; // Wait for WebSocket to be ready
              // Request access to MIDI devices
        navigator.requestMIDIAccess()
            .then((access) => {
                console.log('MIDI Access', access);
                setMidiAccess(access);

                // Iterate through available inputs
                access.inputs.forEach((input) => {
                    input.onmidimessage = handleMidiMessage;
                });
            })
            .catch((err) => {
                console.error('Failed to get MIDI access', err);
            });
    }, [ws]);

    const handleMidiMessage = useCallback((message) => {
        const data = message.data;
        console.log('MIDI message received:', data, ws);
        // ws.send(JSON.stringify(Array.from(message)));
        ws.send(JSON.stringify(data));  // Send the raw MIDI message
    }, [ws]);

    

    return (
        <div>
            <h1>MIDI Connector</h1>
            {midiAccess ? <p>MIDI devices connected!</p> : <p>Waiting for MIDI access...</p>}
        </div>
    );
};

export default MidiConnector;