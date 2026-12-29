// The trolley problem as one sequence: driver, bystander, large man, trapdoor, transplant, loop.
// o[2] is always "Something else, or I'm not sure": nobody gets to abstain, so the five die.
trolley: { lock: true, steps: (() => {
  const NS = 'Something else, or I’m not sure', WAIT = 'There’s no sitting this one out. While you hesitated, the trolley carried straight on and ran over the five.';
  const pc = (sv, a) => `You’re with ${SV[sv][4][a][0]}% of philosophers.`;
  // T holds the answers in order: 0 driver, 1 bystander, 2 large man, 3 trapdoor, 4 transplant, 5 loop. 0 acts, 1 holds back, 2 neither.
  return [
  { n: 'The driver', sc: 'tr:driver', q: 'You’re driving a trolley, and the brakes have failed. Five people are on the track ahead. You can steer onto a side track, where there’s one.',
    o: ['Steer onto the side track', 'Keep going straight', NS],
    r: ['Most people say steer. You’ll kill someone either way, so it’s one or five.', 'Then your trolley kills the five. You’re driving it, so going straight isn’t just standing by.', WAIT],
    say: 'Philippa Foot set out this case in 1967. She compared it with a judge who could stop a deadly riot by framing and executing one innocent man. That’s also one for five, but almost nobody thinks that the judge should.' },
  { n: 'The bystander', sc: 'tr:switch', sv: 24, q: 'Now you’re not the driver. You’re standing by a lever. Pull it, and the trolley switches to the side track, where it kills one person instead of five.',
    o: ['Pull the lever', 'Don’t pull the lever', NS],
    r: [T => `${pc(24, 0)}${T[0] === 0 ? ' It’s the same trade that you made as the driver.' : ''}`, T => `${pc(24, 1)}${T[0] === 0 ? ' You’d steer but not pull, so it matters to you whether you’re already the one driving.' : ''}`, WAIT],
    say: 'Judith Jarvis Thomson made this the famous version. The driver has to kill someone either way. You don’t: you can let five die without killing anyone. That’s the difference between doing and allowing. Even so, most people say pull.' },
  { n: 'The large man', sc: 'tr:push', sv: 25, q: 'You’re on a bridge over the track, behind a very large man. Push him off, and his body will stop the trolley before it reaches the five. He’ll die.',
    o: ['Push him', 'Don’t push him', NS],
    r: [T => `${pc(25, 0)}${T[0] === 0 && T[1] === 0 ? ' You’ve saved five for one every time.' : ' Here you’ll use your own hands, which most people won’t.'}`,
      T => T[0] === 0 && T[1] === 0 ? 'That’s where a lot of people’s intuitions land: turn the trolley, but don’t push the man. So what’s the difference? It’s one death to save five every time.' : `${pc(25, 1)}${T[1] === 1 ? ' You wouldn’t pull the lever either, so you’ve held back both times.' : ''}`,
      WAIT],
    say: 'This is Thomson’s case too. The numbers haven’t changed, but far fewer people will do it.' },
  { n: 'The trapdoor', sc: 'tr:trapdoor', q: 'This time the large man is standing on a trapdoor over the track. You don’t have to touch him. Pull a lever, and he drops in front of the trolley.',
    o: ['Pull the lever', 'Don’t pull the lever', NS],
    r: [T => T[2] === 1 ? 'So you’d drop him but not push him. Is it the touching that matters? He dies either way, and for the same purpose.' : T[2] === 0 ? 'That matches what you did on the bridge. Hands or a lever, it’s the same to you.' : 'So a lever makes it something you can do.',
      T => T[2] === 1 ? 'So it isn’t only about your hands. Something else is stopping you.' : T[2] === 0 ? 'You’d push him but not drop him. That’s unusual, since the lever is the gentler way to do it.' : 'Then the trolley runs over the five.',
      WAIT],
    say: 'In experiments by Joshua Greene and colleagues, more people approved of dropping him by switch than of pushing him. Some philosophers think that the real difference is the doctrine of double effect. You may cause a harm that you foresee as a side effect of doing good, but you may not use that harm as your means.' },
  { n: 'The transplant', sc: 'tr:transplant', q: 'No trolley this time. You’re a surgeon with five patients who’ll die without new organs. A healthy visitor, in for a check-up, is a match for all five.',
    o: ['Operate on the visitor', 'Send the visitor home', NS],
    r: [T => T[2] === 0 ? 'You’re counting lives all the way. Very few people will follow you here.' : 'That’s very unusual. Almost everyone says that the surgeon mustn’t.',
      T => `Almost everyone agrees. Yet it’s one for five again${T[0] === 0 ? ', just as when you steered' : ''}.`,
      'A surgeon who can’t decide doesn’t operate, so the five die.'],
    say: 'Thomson asked why a driver may turn onto one person when a surgeon may not cut up one to save five. Double effect has an answer: the visitor’s death would be the surgeon’s means of saving them. At the lever, the one death is only a side effect. The last case puts that to the test.' },
  { n: 'The loop', sc: 'tr:loop', q: 'You’re at the lever again, but now the side track loops right round and comes back behind the five. A very large man stands on the loop, and hitting him will stop the trolley. If he weren’t there, it would go all the way round and hit the five from the other side.',
    o: ['Pull the lever', 'Don’t pull the lever', NS],
    r: [T => T[2] === 2 ? 'That counts against double effect, which says not to use anyone as your means.' : T[2] === 0 ? 'That fits with pushing the man. You’d use a person to stop the trolley, so double effect isn’t what guides you.' : 'That counts against double effect. You’re using him as your means, as with the man on the bridge, yet you’d do it. So what stopped you pushing can’t be only that.',
      T => T[2] === 0 ? 'Double effect agrees with you here. But it also says not to push the man, and you would, so something else is guiding you.' : T[1] === 0 ? 'That supports double effect. You turned the trolley when the death was a side effect, and you won’t when it’s your means.' : 'Double effect agrees with you here. But it lets you pull the first lever, and you didn’t, so your line seems to be about doing and allowing.',
      'There’s no sitting this one out. The trolley carried straight on and ran over the five. Double effect also says to leave the lever, but it would call that a choice.'],
    say: 'Thomson built the loop to press on double effect. If it’s all right to pull here, then using someone as a means can’t be what makes the difference. Some accept that. Others say don’t pull. Others, like Frances Kamm, refine the doctrine to allow it.' }
  ]; })(),
  end: { h: 'What it shows', p: [
    'Thomson named it the trolley problem in 1976. The puzzle is why it can seem right to turn a trolley onto one person, but wrong to push one, or cut one up, to save five.',
    'Counting lives, doing and allowing, and the doctrine of double effect each explain some of these cases. It’s still argued whether any of them explains them all.',
    'Thomson later changed her mind, and argued that the bystander shouldn’t pull the lever after all.'],
    src: 'Philippa Foot, “The Problem of Abortion and the Doctrine of the Double Effect” (1967); Judith Jarvis Thomson, “Killing, Letting Die, and the Trolley Problem” (1976) and “Turning the Trolley” (2008)' } },
