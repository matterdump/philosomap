# Checking the connections

On 30 December 2026, 24 of the map's connections were fixed (commit 61604d0), and two were taken off the day before (d7605dd). `tools/connections/find.py` prints lines that look wrong for the same reasons.

## What was wrong

- **A line to a whole school that was really about one person.** Newton to British empiricism was only about Hume, and Kant to pragmatism only about Peirce. If the person already has the line, the school doesn't need it.
- **A line between people with no contact.** Hume had never heard of Autrecourt. The map has no label for "had the same idea", so these came off: Autrecourt and Hume, Molina and Plantinga, Reinach and Austin, and Stirner and Nietzsche, where nobody knows whether Nietzsche read him.
- **A line that ran backwards.** Parmenides "drew on" Simplicius, who lived about 1,000 years later.
- **The wrong label.** "In conversation with" is only for people who could have talked. "Followed or drew on" is not for people who disagreed.

## What has been checked, and what hasn't

- Every line to or from a whole school was read once.
- The lines between two people, about 3,400 of them, were only searched for impossible dates and for wording that argues with the label. **Nobody has read them all.** More mistakes are likely.
- Two claims were looked up when lines were rewritten: what Śaṅkara said about the doctrine of emptiness (his commentary on Brahma Sūtra 2.2.31), and that Freud used Mill in his 1891 book on aphasia.
