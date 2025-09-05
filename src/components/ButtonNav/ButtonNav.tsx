import "./ButtonNav.css";

type ButtonNavProps = {
  label: string;
  targetId: string;
};

export function ButtonNav({ label, targetId }: ButtonNavProps) {
  const handleClick = () => {
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return <button className="btn-nav" onClick={handleClick}>{label}</button>;
}