const paths = {
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  heart: <path d="M20.8 8.5c0 4.2-8.8 10-8.8 10S3.2 12.7 3.2 8.5a4.8 4.8 0 0 1 8.8-2.6 4.8 4.8 0 0 1 8.8 2.6Z"/>,
  bag: <><path d="M5 8h14l2 13H3L5 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  truck: <><path d="M2 5h13v12H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  return: <path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>,
  shield: <path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6zM8 12l3 3 5-6"/>,
  support: <path d="M4 13V10a8 8 0 0 1 16 0v3M4 12H2v6h4v-6zM20 12h2v6h-4v-6zM20 18c0 3-4 3-8 3"/>,
  left: <path d="m14 5-7 7 7 7M7 12h14"/>,
  right: <path d="m10 5 7 7-7 7M3 12h14"/>,
  plus: <path d="M12 5v14M5 12h14"/>
};

export default function Icon({ name, size, ...props }) {
  return <svg className="ico" viewBox="0 0 24 24" aria-hidden="true" width={size} height={size} {...props}>{paths[name]}</svg>;
}
