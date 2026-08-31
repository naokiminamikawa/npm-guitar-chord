# guitar-scale-cli

A CLI tool for displaying musical scales, designed for learning guitar and music theory.

## Installation

Install globally from npm:

```bash
npm install -g guitar-scale-cli
```

View the package on npm:

https://www.npmjs.com/package/guitar-scale-cli

## Quick Start

Display the C Major scale:

```bash
guitar-scale C major
```

Output:

```text
C D E F G A B
```

Display the A Minor scale:

```bash
guitar-scale A minor
```

Output:

```text
A B C D E F G
```

## Usage

```bash
guitar-scale <root-note> <scale-type>
```

### Examples

```bash
guitar-scale C major
guitar-scale G major
guitar-scale A minor
guitar-scale E minor
```

### Parameters

| Parameter  | Description     | Example             |
| ---------- | --------------- | ------------------- |
| root-note  | Scale root note | C, D, E, F, G, A, B |
| scale-type | Scale type      | major, minor        |

## Supported Scales

- Major
- Minor

## Local Development

Install dependencies:

```bash
npm install
```

Create a local symlink:

```bash
npm link
```

Run locally:

```bash
guitar-scale C major
```

## Development

### Lint

```bash
npm run lint
```

### Format / Fix

```bash
npm run fix
```

## Technical Specifications

### Major Scale

Interval pattern:

```text
Whole Whole Half Whole Whole Whole Half
```

Example:

```text
C D E F G A B
```

### Minor Scale

Interval pattern:

```text
Whole Half Whole Whole Half Whole Whole
```

Example:

```text
A B C D E F G
```

Scales are calculated dynamically using interval patterns rather than pre-defined note lists.

## License

MIT
