import dragon2d from '../assets/dragon-2d.png';
import dragon3d from '../assets/dragon-3d.png';
import frenzy from '../assets/dragon-frenzy.png';
import calcus from '../assets/calcus.png';
import converter from '../assets/number-converter.png';
import campus from '../assets/campus-map.png';

export const projects = [
  { title: '2D character', text: 'A dragon, drawn and colored by hand.', src: dragon2d, wide: true, alt: 'Drawing of a purple four-legged dragon with orange and green patterned wings' },
  { title: '3D character development', text: 'The same dragon, modeled and textured in Blender.', src: dragon3d, wide: true, alt: 'The purple dragon as a 3D model in Blender' },
  { title: 'Campus map', text: 'Hover over a dot to learn about a Rhode Island College building.', src: campus, wide: true, alt: 'Desktop app with an aerial campus map covered in red dots and a list of buildings' },
  { title: 'Dragon Frenzy: Jewels From the Sky', text: 'A game starring a pink dragon.', src: frenzy, alt: 'Dragon Frenzy title screen with a pink dragon and a Start button' },
  { title: 'CalcUs', text: 'A calculator app for Android.', src: calcus, alt: 'CalcUs splash screen on a phone' },
  { title: 'Number converter', text: 'Binary to decimal, inside the CalcUs app.', src: converter, alt: 'Number converter on a phone turning binary 101101 into decimal 45' },
];
