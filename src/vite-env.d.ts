/// <reference types="vite/client" />

// Allow PNG/JPG/SVG imports
declare module '*.png' {
    const src: string
    export default src
}
declare module '*.jpg' {
    const src: string
    export default src
}
declare module '*.svg' {
    const src: string
    export default src
}
declare module '*.jpeg' {
    const src: string
    export default src
}
