import Image from 'next/image';

export default function Home() {
  return (
    <>
      <h1>Create your own themes, with ease and speed</h1>
      <section>
        <p>
          Simple to use, create your custom theme and copy the settings to your
          tmux configuration file.
        </p>
        <button>Create Theme</button>
        <figure>
          <Image
            src="/home-demo1.png"
            alt="Tmux theme Preview"
            width={612}
            height={364}
          />
          <figcaption>Preview of a custom theme</figcaption>
        </figure>
      </section>
      <section>
        <h2>Features</h2>
        <p>
          Choose a ready to use theme and once installed change what you dont
          like.
        </p>
        <button>View Themes</button>
        <Image
          src="/home-demo2.png"
          alt="Tmux theme Features"
          width={512}
          height={364}
        />
      </section>
    </>
  );
}
