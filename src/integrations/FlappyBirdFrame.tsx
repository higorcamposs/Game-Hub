import flappyBirdHtml from "../../Flappy-Flight/flappy-bird.html?raw";

export default function FlappyBirdFrame() {
  return (
    <iframe
      title="Flappy Flight"
      srcDoc={flappyBirdHtml}
      className="h-full w-full border-0 bg-sky-300"
    />
  );
}
