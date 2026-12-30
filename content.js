// Edit text here. No build needed: save, commit, refresh.
window.SITE={};
// Replace everything in [brackets] with your own details. Put photos in /public and set the paths.
SITE.artist={name:"Harsh",email:"harshnocast2002@gmail.com",phone:"+91 76898 10598",
 heroPhoto:"",portrait:"",formEndpoint:"", // e.g. a Formspree URL
 socials:{Instagram:"https://instagram.com",YouTube:"https://youtube.com",Spotify:"https://open.spotify.com",Facebook:"https://facebook.com"}};
// audio: "/audio/song.mp3" (empty = synthesised placeholder). spotifyId: track ID. art: image path.
SITE.tracks=[
 {title:"[Original Song One]",type:"Originals",genre:"Acoustic",year:"[Year]",audio:"",art:"",spotifyId:"",ytMusic:""},
 {title:"[Single Two]",type:"Singles",genre:"Indie folk",year:"[Year]",audio:"",art:"",spotifyId:"",ytMusic:""},
 {title:"[Original Song Three]",type:"Originals",genre:"Soft rock",year:"[Year]",audio:"",art:"",spotifyId:"",ytMusic:""},
 {title:"[Cover Song]",type:"Covers",genre:"Unplugged",year:"[Year]",audio:"",art:"",spotifyId:"",ytMusic:""}];
SITE.videos=["Live guitar","Acoustic session","Cover song","Studio recording","Music video","Behind the scenes"].map(c=>({category:c,title:`[${c} title]`,youtubeId:"",thumb:""}));
// {date:"2027-01-31",event:"",venue:"",city:"",country:"",link:""}
SITE.shows=[{date:"2027-02-23",event:"Harsh's LIVE Concert",venue:"Albert Hall",city:"Jaipur",country:"Rajasthan, India"}];
SITE.gallery=["Portrait","Guitar","Rehearsal","Studio","Stage","Candid"].map(c=>({label:c,src:""}));
// Covers that play on YouTube. youtubeId opens in the video modal; link opens in a new tab.
SITE.covers=[
 {title:"Taaj",platform:"YouTube Music",thumbId:"kykxEHw2KBk",link:"https://music.youtube.com/watch?v=kykxEHw2KBk&list=RDAMVMkykxEHw2KBk"},
 {title:"Taaj Unplugged",platform:"YouTube",thumbId:"jVDlth1HY9g",youtubeId:"jVDlth1HY9g",link:"https://www.youtube.com/watch?v=jVDlth1HY9g"}];
SITE.about={line:"[One line about the moment music first found you.]",
 story:"[Your story: where you grew up, how you learned to sing and play, and what you write about today.]",
 facts:{Background:"[Add background]",Influences:"[Add influences]",Experience:"[Add experience]","What drives me":"[Add what drives you]"}};
