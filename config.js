// EDIT THIS FILE ONLY — everything on the site reads from here.
window.WEDDING = {
  bride: "Linah", groom: "Caleb",            // bride is shown first
  brideFull: "Linah Wesonga", groomFull: "Caleb Wafula Braham",
  dateISO: "2027-02-06T00:00:00+03:00",
  dateText: "Saturday, 6 February 2027",
  place: "Bungoma, Kenya",
  venue: "Milimani Gardens",                 // shown in the hero
  verse: "My beloved is mine and I am his", verseRef: "Song of Solomon 2:16",
  timeZone: "Africa/Nairobi",                // the hero's live date and "days to go" follow this time zone
  // Leave venue/time empty until confirmed -> shows "To be confirmed".
  // MAP PIN: once the venue is known, set `place` to its name + town
  //   (e.g. "ACK St. Peter's Cathedral, Bungoma") or exact coordinates ("0.5635,34.5606").
  //   That turns on the pin + "Get Directions" buttons and moves the map to the venue.
  //   `map` is optional: paste a Google Maps share link to use that exact pin instead.
  ceremony:  { venue: "Milimani Gardens, Bungoma", time: "", place: "Milimani Gardens, Bungoma", map: "" },
  reception: { venue: "Milimani Gardens, Bungoma", time: "", place: "Milimani Gardens, Bungoma", map: "" },
  // OUR STORY GALLERY. Put photos in /images/gallery and add an entry. `wide:true` for landscape photos. No captions are shown.
  // Keep `alt` descriptive (it is read aloud for visually-impaired guests). Add/remove entries freely.
  gallery: [
    { src:"images/gallery/dinner.jpg", wide:true, alt:"Linah and Caleb smiling together in a selfie at a dinner date" },
    { src:"images/gallery/family.jpg", wide:true, alt:"Linah and Caleb with family and friends in a garden" },
    { src:"images/gallery/out-and-about.jpg", wide:true, alt:"Linah and Caleb sitting outdoors and smiling at the camera" },
    { src:"images/gallery/another-one.jpg", alt:"Linah and Caleb standing together on a garden path" },
    { src:"images/gallery/another-date.jpg", alt:"Linah and Caleb standing side by side beside a hedge" },
    { src:"images/gallery/second-date.jpg", alt:"Linah and Caleb smiling at each other on a garden path" }
  ],
  // VIDEOS shown just below the hero (10-second clips in /videos)
  videos: [
    { src:"videos/date.mp4", title:"Date" },
    { src:"videos/games.mp4", title:"A moment for games" }
  ],
  // WEDDING PHOTOS: paste the shared Google Photos album link here (e.g. "https://photos.app.goo.gl/...").
  // Empty = the Photos section stays hidden. Set it after the wedding and redeploy.
  photos: "",
  // RSVP via WhatsApp (country code, no + or spaces)
  whatsapp: "254711613748"
};
