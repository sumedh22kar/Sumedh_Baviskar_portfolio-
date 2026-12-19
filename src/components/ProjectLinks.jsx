// Only links that exist are rendered, and the first one is the main button.
export default function ProjectLinks({ project, showCaseStudy = false }) {
  const links = [
    showCaseStudy && ['Case study', project.caseStudyUrl],
    project.liveUrl && ['Live demo', project.liveUrl],
    project.githubUrl && ['GitHub', project.githubUrl],
  ].filter(Boolean);

  return (
    <div className="actions">
      {links.map(([label, href], index) => (
        <a key={label} className={index === 0 ? 'button' : 'button quiet'} href={href}>{label}</a>
      ))}
    </div>
  );
}
