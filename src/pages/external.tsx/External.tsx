import ExternalStyle from "./External.module.css";

function External() {
  return (
    <div className={ExternalStyle.wrapper}>
      <h4 className={ExternalStyle.title}>external CSS</h4>
      <p className={ExternalStyle.text}>
        Here we use external CSS to change the background color of a div as you
        wish and a bit more changes!
      </p>
    </div>
  );
}

export default External;
