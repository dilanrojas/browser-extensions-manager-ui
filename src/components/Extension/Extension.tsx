import './Extension.css'

interface Props {
  logo: string
  name: string
  description: string
  isActive: boolean
  removeExtension: (name: string) => void
  toggleExtension: (name: string) => void
}

export default function Extension({ logo, name, description, isActive, removeExtension, toggleExtension }: Props) {
  return (
    <article className='extension'>
      <div className='extension-top'>
        <img srcSet={logo} />
        <div className='extension-top-text'>
          <h3>{name}</h3>
          <p>{description}</p> </div>
      </div>
      <div className='extension-bottom'>
        <button onClick={() => removeExtension(name)} className='remove-btn'>
          <span>Remove</span>
        </button>
        <button
          onClick={() => toggleExtension(name)}
          className="extension-bottom-switcher"
          aria-checked={isActive}
        >
        </button>
      </div>
    </article>
  );
}

