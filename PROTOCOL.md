# Directive Received Protocol
Notes on how the client and server communicate.

## 1. Syntax and Format
Messages will be sent in plain text. Each message will have an "event" name
followed by a single colon (":") to denote the start of the message body. The
colon is required even if the message is empty.
```none
[event-name]:[message-body?]
```

## 2. Connection
1. After WebSocket handshake, the client will send a single string representing
the player's name with the event `client-hello`. For example:
```none
client-hello:Jerry
```
2. Upon receiving the player name from the client and validating it, the server
will send a `server-hello` with the following data in JSON (temporary format):
    - player position
    - world bounds
    - base tile
    - general map geography
    - player id?

## 3. Updates
After the initial state, subsequent updates will be sent at the update rate of
the server. Only entities that have changed since the last update will be
serialized and sent.
