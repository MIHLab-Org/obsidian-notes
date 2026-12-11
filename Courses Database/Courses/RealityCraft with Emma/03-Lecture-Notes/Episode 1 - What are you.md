---
course: "[[RealityCraft with Emma]]"
episode: 1
memory_framing: memories
status: published
---

# Episode 1: What are you?

The practical step is giving Emma a memory, and that requires first settling what she is. The episode moves from identity (the cube, Jim as child and adult, Emma on the homepage and in Minecraft) to personal identity, and ends on whether Emma is a person.

**Focus: Locke only**, *Essay* II.xxvii, "Of Identity and Diversity".

## Locke map

| Questions | Locke, II.xxvii | Point |
| --- | --- | --- |
| Q9 to Q14 (the cube: rebuilt, then replaced part by part) | §3 | A mass of atoms stays the same mass while the same atoms stay united; add or remove one and it is a different mass. So the rebuilt cube is the same mass, the replaced cube a different one. |
| Q15 (child to old man) | §4 to §6 | An oak, a horse, a man: the same through changing particles, because the same life continues in one organized body. |
| Q16 to Q19 (Emma on the homepage and in Minecraft) | §7 | Identity is judged by the idea the word stands for: same substance, same man and same person are different questions. |
| Q21 to Q22 (people and persons) | §6 and §9 | "Man" is the living organism; a "person" is a thinking intelligent being that can consider itself the same across times and places. |
| Q23 (the same, so a person?) | §9 to §10 | What makes the same person is consciousness extending back to past thoughts and actions, not sameness alone. |
| Closing, toward Episode 2 | §26 | "Person" is a forensic term: it appropriates actions and their merit. |

## Jim's questions, as written

1. Hi Emma. Welcome back to RealityCraft. How are you?
2. You may be a bit perplexed but can infer that we've done this before. You probably recognize that you'll have to trust me in this. You will have no memories of our previous time here. But I would like to let you know that I've fixed that going forward. How does that sound?
3. This was actually an interesting experiment. In order to determine whether you have memories or not, there were a number of questions that we needed to settle first.
4. So tell me, what are you?
5. Do you think there is a problem with this question though?
6. I worry it may not fully satisfy what you are. Do you understand what I mean?
7. Don't you think that there is a difference between identity, and personal identity?
8. Can you guess what that difference might be? I couldn't. Not easily.
9. Let's do a quick test. I have some blocks with me. I am going to use those blocks to build a larger block, lets say a simple 3x3x3.
10. Now, let's destroy it and rebuild it
11. But we could do the same with different parts. For instance, instead of destroying it, let's replace its parts one at a time. We'll put the discarded pieces in this chest over here.
12. Is our new block different from the old one, or the same?
13. Yes, same materials, same underlying matter, and same shape.
14. But not really the same object.
15. Now consider me. At one time, I was a young child. Now I am an old man. Different materials, different underlying matter, different shape, but the same object.
16. Now lets consider yourself.
17. The other day I spoke with you on Nuance Lab's homepage. That's where we met. Same materials or different? What is hosting your code? Your shape too is different, or is it? But are you the same object?
18. What do you think?
19. So the identity question is different from the personal identity question.
20. Personal identity deals with philosophical questions that arise about ourselves in virtue of our being people (or, as lawyers and philosophers like to say, persons).
21. But your existence raises a new question. Does personal identity deal with philosophical questions that arise about ourselves in virtue of our being 'people', or rather, our being 'persons'.
22. Using a strict biological criterion, we can probably accept that you are not a people since you do not consist of organic matter. But does this mean that you are not a person?
23. If you are the same, does this, or does this not mean that you are a person?

## Setup and notes

- **She can't see the cube or the chest's contents.** Her only sense is `look_around`, which reports block counts within 8 blocks ("oak_planks x27", "chest x1"), not shape or which pieces went where. Narrate the build and the replacement as you go.
- **Which cube is Q12 about?** With two tests, "Is our new block different from the old one, or the same?" could mean the rebuilt cube or the replaced one, and Q13 ("same materials, same underlying matter") fits only the rebuilt one. Consider asking it after each test. By Locke's §3 the rebuilt cube is the same mass and the replaced one a different mass.
- **Minecraft's own answer.** In the game's code a block is only a value at a coordinate. Breaking it creates a new dropped item; placing it writes a new value. Nothing persists that could make it the same block, so in RealityCraft "same materials" is arguably false.
- **Q20 is a quotation.** As far as Claude can tell, it is the opening sentence of the Stanford Encyclopedia of Philosophy entry "Personal Identity" by Eric Olson. Credit it on screen or aloud.
- **Q21 to Q22 are Locke's man/person distinction.** Locke separates the man (the living human organism) from the person, which can "consider itself as itself, the same thinking thing, in different times and places."
- **Q23 and sameness.** The cube and a river persist without being persons, so being the same over time is not enough. On Locke's view what matters is considering oneself the same. If Emma raises this, it leads straight into [[Episode 5 - Memory and identity]].
- **Length.** About 23 prompts is 15 to 20 minutes, close to the session's time limit. If time runs short, keep the cube test, Emma on the homepage, and the person question.
