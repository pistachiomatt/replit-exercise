# Flatval API — v1.0.0

Flatval executes JavaScript code and returns the result in a flat-map serialized format. Like Node's REPL, it returns the value of the last expression evaluated.

**Base URL:** `https://cfe5449c-1dee-4d0a-a05d-fa43ad453bb0-00-1mbgb0ysgamjo.janeway.replit.dev`

## POST /eval

Evaluate a JavaScript expression.

### Request Body

```json
{
  "code": "1 + 2",
  "sessionId": "my-session-id"
}
```

| Field | Type | Description |
|-------|------|-------------|
| `code` | string | JavaScript code to evaluate |
| `sessionId` | string | Session identifier. State is preserved in-memory per session; server restarts lose sessions. |

### Response Body

```json
{
  "root": "<uuid>",
  "serialized": {
    "<uuid>": { "type": "number", "value": 3 }
  }
}
```

| Field | Type | Description |
|-------|------|-------------|
| `root` | string | UUID of the root node in the serialized map |
| `serialized` | object | Flat map of UUID → Serialized value |

## Serialized Types

### `number`
```json
{ "type": "number", "value": 3 }
```

### `string`
```json
{ "type": "string", "value": "hello" }
```

### `boolean`
```json
{ "type": "boolean", "value": true }
```

### `null`
```json
{ "type": "null", "value": "" }
```

### `undefined`
```json
{ "type": "undefined" }
```
No `value` field (or empty string).

### `object`
```json
{
  "type": "object",
  "value": [
    { "key": "<uuid-of-key>", "value": "<uuid-of-value>" },
    { "key": "<uuid-of-key>", "value": "<uuid-of-value>" }
  ]
}
```
Keys and values are references to other entries in the serialized map. Keys are typically StringSerialized.

### `array`
```json
{
  "type": "array",
  "value": ["<uuid-of-element>", "<uuid-of-element>"]
}
```
Elements are references to other entries in the serialized map.

### `error`
```json
{
  "type": "error",
  "value": {
    "name": "ReferenceError",
    "message": "x is not defined",
    "stack": "ReferenceError: x is not defined\n    at eval.js:1:1..."
  }
}
```

## Circular References

Circular references are handled naturally by the flat-map format. An object can reference its own UUID:

```json
{
  "root": "abc",
  "serialized": {
    "abc": {
      "type": "object",
      "value": [
        { "key": "def", "value": "abc" }
      ]
    },
    "def": { "type": "string", "value": "self" }
  }
}
```

Here `abc.self → abc` (the value points back to the root object's own UUID).
