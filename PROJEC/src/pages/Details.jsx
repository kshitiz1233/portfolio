function Details() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "30px",
        padding: "30px",
        margin: "20px",
        backgroundColor: "#f4f4f4",
        borderRadius: "15px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
      }}
    >
      {/* Profile Image */}
      <img
        src="C:\Users\awast\Documents\image.jpg"
        alt="Kshitiz"
        style={{
          width: "180px",
          height: "180px",
          borderRadius: "50%",
          objectFit: "cover",
          border: "4px solid #0077b6",
        }}
      />

      {/* About Me */}
      <div>
        <h1>About Me</h1>

        <p>
          Hi, I'm <strong>Kshitiz</strong>, a B.Tech Computer Science &
          Engineering student at <strong>SRMCEM, Lucknow</strong>.
        </p>

        <p>
          I completed my schooling from St fidelis College <strong>ICSE</strong> school.
        </p>

        <p>
          I am passionate about <strong>Robotics</strong> and have participated
          in several interschool robotics competitions, winning multiple prizes.
        </p>

        <p>
          Currently, I am learning
          <strong> HTML, CSS, JavaScript, React, Java, and DSA</strong> to
          become a skilled Software Engineer.
        </p>
      </div>
    </div>
  );
}

export default Details;