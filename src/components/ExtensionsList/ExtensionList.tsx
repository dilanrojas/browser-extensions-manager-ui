import './ExtensionList.css'
import Extension from '../Extension/Extension.tsx'
import { useExtensions, type FilterType } from '../../context/ExtensionsContext.tsx';
import { useState } from 'react';

export default function ExtensionList() {
  const { getFilteredExtensions, toggleExtension, removeExtension } = useExtensions();
  const [filter, setFilter] = useState<FilterType>('all');

  const data = getFilteredExtensions(filter);

  return (
    <>
      <section className='extension-list-section'>
        <header className='extension-list-header'>
          <h1>Extension List</h1>
          <nav className='extension-list-header-nav'>
            <ul className='extension-list-header-nav-list'>
              <li>
                <button
                  className={`extensions-list-header-button ${filter === 'all' ? 'active' : ''}`}
                  onClick={() => setFilter('all')}
                >
                  <span>All</span>
                </button>
              </li>
              <li>
                <button
                  className={`extensions-list-header-button ${filter === 'active' ? 'active' : ''}`}
                  onClick={() => setFilter('active')}
                >
                  <span>Active</span>
                </button>
              </li>
              <li>
                <button
                  className={`extensions-list-header-button ${filter === 'inactive' ? 'active' : ''}`}
                  onClick={() => setFilter('inactive')}
                >
                  <span>Inactive</span>
                </button>
              </li>
            </ul>
          </nav>
        </header>
        <section className='extension-list-section'>
          <ul className='extension-list-section-list'>
            {data && data.map(({ logo, name, description, isActive }, id) => (
              <li key={id}>
                <Extension
                  logo={logo}
                  name={name}
                  description={description}
                  isActive={isActive}
                  removeExtension={() => removeExtension(name)}
                  toggleExtension={() => toggleExtension(name)}
                />
              </li>
            ))}
          </ul>
        </section>
      </section>
    </>
  )
}
