import { useState } from 'react';
import type { Translation } from '../types/translation';
import { defaultTranslations, AVAILABLE_LOCALES } from '../mock/mockData';
import EditTranslationView from '../components/EditTranslationView';
import './TranslationPage.css';

export default function TranslationPage() {
  const [translations, setTranslations] = useState<Translation[]>(defaultTranslations);
  const [editingLocale, setEditingLocale] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newLocale, setNewLocale] = useState('');

  const editingTranslation = translations.find((t) => t.locale === editingLocale);
  const usedLocales = translations.map((t) => t.locale);
  const remainingLocales = AVAILABLE_LOCALES.filter((l) => !usedLocales.includes(l.code));

  const handleAddLocale = () => {
    const localeInfo = AVAILABLE_LOCALES.find((l) => l.code === newLocale);
    if (!localeInfo) return;

    // TODO: nối API POST /translation ở bước sau
    setTranslations((prev) => [
      ...prev,
      {
        locale: localeInfo.code,
        language_name: localeInfo.name,
        translate: { placeholder_text: 'Discount code', button_text: 'Apply' },
      },
    ]);
    setShowAddModal(false);
    setNewLocale('');
  };

  const handleConfirmDelete = () => {
    // TODO: nối API DELETE /translation/:locale ở bước sau
    setTranslations((prev) => prev.filter((t) => t.locale !== deleteTarget));
    setDeleteTarget(null);
  };

  const handleSaveTranslation = (updated: Translation['translate']) => {
    // TODO: nối API POST /translations ở bước sau
    setTranslations((prev) =>
      prev.map((t) => (t.locale === editingLocale ? { ...t, translate: updated } : t)),
    );
    setEditingLocale(null);
  };

  if (editingTranslation) {
    return (
      <EditTranslationView
        translation={editingTranslation}
        onBack={() => setEditingLocale(null)}
        onSave={handleSaveTranslation}
      />
    );
  }

  return (
    <div className="app-shell">
      <div className="translation-page">
        <h1 className="page-title">Translations</h1>
        <p className="page-subtitle">Edit and translate every texts into your desired language</p>

        <div className="languages-card">
          <div className="languages-card-header">Languages</div>

          {translations.map((t) => (
            <div className="language-row" key={t.locale}>
              <div className="language-row-left">
                <span className="language-name">{t.language_name}</span>
                {t.is_default && <span className="badge">Default</span>}
              </div>

              {t.is_default ? (
                <button className="link-btn" onClick={() => setEditingLocale(t.locale)} type="button">
                  Edit
                </button>
              ) : (
                <div className="menu-wrap">
                  <button
                    className="kebab-btn"
                    onClick={() => setOpenMenu(openMenu === t.locale ? null : t.locale)}
                    type="button"
                  >
                    •••
                  </button>
                  {openMenu === t.locale && (
                    <div className="dropdown-menu">
                      <button type="button" onClick={() => { setEditingLocale(t.locale); setOpenMenu(null); }}>
                        Edit
                      </button>
                      <button type="button" onClick={() => { setDeleteTarget(t.locale); setOpenMenu(null); }}>
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          <button className="add-locale-btn" onClick={() => setShowAddModal(true)} type="button">
            + Add locale
          </button>
        </div>
      </div>

      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-header">
              <span>Add locale</span>
              <button className="modal-close" onClick={() => setShowAddModal(false)} type="button">×</button>
            </div>
            <div className="modal-body">
              <label>Choose language</label>
              <select value={newLocale} onChange={(e) => setNewLocale(e.target.value)}>
                <option value="">Select a language</option>
                {remainingLocales.map((l) => (
                  <option key={l.code} value={l.code}>{l.name}</option>
                ))}
              </select>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowAddModal(false)} type="button">Cancel</button>
              <button className="btn-primary" disabled={!newLocale} onClick={handleAddLocale} type="button">Add</button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-header">
              <span>Remove 1 language?</span>
              <button className="modal-close" onClick={() => setDeleteTarget(null)} type="button">×</button>
            </div>
            <div className="modal-body">
              <p>This can't be undone.</p>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setDeleteTarget(null)} type="button">Cancel</button>
              <button className="btn-danger" onClick={handleConfirmDelete} type="button">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}