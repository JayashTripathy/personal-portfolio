export type Track = {
  title: string;
  artist: string;
  /** Album cover, served by Apple. */
  cover: string;
  /** Official 30-second preview, served by Apple. */
  preview: string;
  /** Apple's terms ask for a link to the song next to its preview. */
  link: string;
};

// Previews and covers come from Apple's search API. To add a song, open
// https://itunes.apple.com/search?entity=song&term=<song and artist>
// and copy `previewUrl`, `artworkUrl100` and `trackViewUrl`.
export const TRACKS: Track[] = [
  {
    title: "Time",
    artist: "Hans Zimmer",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2b/62/eb/2b62ebd7-aa99-988a-0fee-714162f6fbeb/093624965008.jpg/200x200bb.jpg",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e0/1d/a4/e01da4a2-a75f-7ebf-9971-3d49e17efc57/mzaf_10500078769097048384.plus.aac.p.m4a",
    link: "https://music.apple.com/us/album/time/380349905?i=380350246",
  },
  {
    title: "Nuvole Bianche",
    artist: "Ludovico Einaudi",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ea/44/86/ea448600-257f-670f-7f06-332e02b42abc/06UMGIM59381.rgb.jpg/200x200bb.jpg",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ff/fa/69/fffa69f5-e211-f07a-3cf5-00cb7da45ff5/mzaf_14287964916283003411.plus.aac.p.m4a",
    link: "https://music.apple.com/us/album/nuvole-bianche/1440762051?i=1440762319",
  },
  {
    title: "On The Nature Of Daylight",
    artist: "Max Richter",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/58/ec/d7/58ecd75d-8df8-c05f-5e1a-b144292c6493/17UM1IM64259.rgb.jpg/200x200bb.jpg",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/85/ec/31/85ec3121-880e-8d05-70ee-a3f5cad67d29/mzaf_13875593167782602175.plus.aac.p.m4a",
    link: "https://music.apple.com/us/album/on-the-nature-of-daylight/1368089903?i=1368090483",
  },
  {
    title: "Cornfield Chase",
    artist: "Hans Zimmer",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f4/5b/73/f45b735a-8d7a-9713-b217-0f8e1593c28b/794043201943.jpg/200x200bb.jpg",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/ee/23/3aee2300-f6f7-a006-e20f-28092e814cbe/mzaf_1624587954644600228.plus.aac.p.m4a",
    link: "https://music.apple.com/us/album/cornfield-chase/1533983552?i=1533984393",
  },
  {
    title: "Near Light",
    artist: "Ólafur Arnalds",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/0d/b4/30/0db43079-f941-81b4-7e90-1a7379cc1d82/4050486060186_cover.jpg/200x200bb.jpg",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/20/ee/c5/20eec5f4-f3fc-746a-b443-b00d068f942e/mzaf_12291157273157330803.plus.aac.p.m4a",
    link: "https://music.apple.com/us/album/near-light/1451058763?i=1451058775",
  },
  {
    title: "Merry Christmas Mr. Lawrence",
    artist: "Ryuichi Sakamoto",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/62/d7/35/62d735b2-a993-a2ad-e08c-5edd9be06202/886448177739.jpg/200x200bb.jpg",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/38/50/ef/3850ef14-3bfe-0882-4b99-d181129d3664/mzaf_261586289961530455.plus.aac.p.m4a",
    link: "https://music.apple.com/us/album/merry-christmas-mr-lawrence/1500818100?i=1500818105",
  },
  {
    title: "Flight from the City",
    artist: "Jóhann Jóhannsson",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/11/12/7d/11127dd5-936e-4ef9-66fc-2a4760940859/16UMGIM02397.rgb.jpg/200x200bb.jpg",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1f/7a/11/1f7a11ef-93f5-f847-c0f2-5ec99850861e/mzaf_1984851975721376349.plus.aac.p.m4a",
    link: "https://music.apple.com/us/album/flight-from-the-city/1440775286?i=1440775291",
  },
  {
    title: "An Ending (Ascent)",
    artist: "Brian Eno",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/2e/0d/50/2e0d5074-77f0-e0a6-afcf-edb001499088/19UMGIM40901.rgb.jpg/200x200bb.jpg",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7e/64/6c/7e646c3a-9062-5efd-f95f-1bd366ac212c/mzaf_4833788085702600117.plus.aac.p.m4a",
    link: "https://music.apple.com/us/album/an-ending-ascent/1462265861?i=1462266178",
  },
  {
    title: "One Summer's Day",
    artist: "Joe Hisaishi",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/12/dc/cf/12dccf7e-32ce-12e8-03fe-37574d6c2197/TKCA-72165.jpg/200x200bb.jpg",
    preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a2/bf/a2/a2bfa255-786b-551c-2433-f40d5b7cbb6e/mzaf_6741552970465711655.plus.aac.p.m4a",
    link: "https://music.apple.com/us/album/one-summers-day/883501721?i=883501723",
  },
];
