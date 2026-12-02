P=[
"night courtyard of an old Rajasthani haveli, a small figure standing by a dry well startled, villagers' shuttered windows around, moonlit mist",
"a young man with a bag arriving at a village in Rajasthan on a dusty road at dusk, bullock cart, distant haveli",
"bullock cart driver stopping at a large wooden gate of an old haveli, young man stepping down, evening dust",
"wide view of a 150-year-old haveli with jharokhas and worn yellow plaster, dry well in courtyard, neem tree behind, twilight",
"young man inside a dim diwan-khana looking at an old framed portrait of an elderly man with turban, dusty room, daylight through lattice",
"old village priest with lantern speaking to young man at the haveli veranda at dusk, small flame, mist",
"elderly priest warning young man with raised finger in lantern light on haveli veranda, night",
"upstairs room of old haveli, young man lying on a floor bed, moonlight through carved jali making patterns on floor",
"young man awake in bed hearing sounds, courtyard faintly visible through the window below in moonlight, night",
"view through a jharokha window of a tall turbaned dark silhouette standing in moonlit courtyard, small, far away, mist",
"turbaned shadow figure at a small stone shrine behind haveli striking a stone, moonlit thorny yard, mist",
"young man sitting under blanket in bed at night, then thin dawn light at the window, simple scene",
"small stone platform with a black stone smeared with vermilion among thorny bushes behind an old haveli, freshly dug soil, morning light",
"close ground view of fresh boot footprint in dug soil near a small shrine, morning, small figure of young man crouching",
"village chaupal under a banyan tree, elders sitting in a circle, an old woman speaking, young man listening, daylight",
"depiction of a famine-year village, cracked dry earth, thin villagers, a thakur in turban hiding sacks of grain in a cellar, historical illustration",
"young man opening an old wooden chest in haveli room, finding a red cloth bound ledger, dusty daylight",
"old priest standing at doorway of dim haveli room with soil on his hands, young man holding ledger to chest, evening light",
"old priest walking away through haveli gate glancing back, young man watching from veranda, dusk",
"young man hiding under a stone staircase in dark haveli at night, moonlit courtyard ahead, waiting",
"old priest with a spade and sack at the shrine at night in moonlight, tall turbaned shadow approaching, mist",
"old priest about to dig at black stone, shadow figure standing before him, wind blowing dust and neem leaves, moonlit night",
"old priest fallen on the ground, spade dropped, shadow figure striking a stone three times, moonlit yard",
"young man with a lantern folding hands before a tall turbaned shadow figure in moonlit courtyard, small figures",
"shadow figure bowing head and pointing toward roots of the neem tree, priest trembling on ground, moonlit, mist",
"young man digging soil near neem roots with hands, uncovering an old stone slab with footprints carved, lantern light, night",
"underground stone cellar with old grain stores and a stone water tank, young man with lantern, historically accurate Rajasthani stepwell style architecture",
"old priest sitting on the cellar steps weeping and confessing, young man listening, lantern light",
"morning, villagers gathered at the haveli yard looking into the opened cellar entrance, young man speaking, daylight",
"villagers and young man performing puja at the small shrine with marigolds and oil lamps, daylight, village celebration",
"night, a single oil lamp glowing on a neem tree branch above the small shrine, fireflies, quiet moonlit haveli behind",
]
STYLE=("Authentic 2D Indian village art, grounded historical realism, historically accurate architecture, natural water bodies, natural daylight/moonlight, traditional Indian environment, organic textures, hand-painted 2D illustration, 16:9 wide frame, characters small to medium in frame, no text, no letters, no watermark, no portraits")
import sys
if __name__=="__main__":
    a,b=int(sys.argv[1]),int(sys.argv[2])
    for i in range(a,b): print(i+1,P[i]+". "+STYLE)
