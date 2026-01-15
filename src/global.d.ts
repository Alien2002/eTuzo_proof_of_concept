// Allow importing CSS/SCSS/LESS files in TypeScript
declare module '*.css';
declare module '*.scss';
declare module '*.less';
declare module '*.module.css';
declare module '*.module.scss';
declare module '*.module.less';

// Add other static asset types if needed
declare module '*.svg' {
  const content: any;
  export default content;
}
