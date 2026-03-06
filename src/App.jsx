/**
 * App Component
 * ─────────────
 * Root of the Opportunity & Pipeline Intelligence app.
 *
 * Responsibilities:
 *  - Owns active tab state
 *  - Manages form modal open/close + which opportunity is being edited
 *  - Wires all components together via the useOpportunities hook
 */

import React, { useState } from 'react'
import Header from './components/Header'
import OpportunityList from './components/OpportunityList'
import OpportunityForm from './components/OpportunityForm'
import FollowUpReminders from './components/FollowUpReminders'
import KPIDashboard from './components/KPIDashboard'
import { useOpportunities } from './hooks/useOpportunities'

export default function App() {
  const [activeTab, setActiveTab] = useState('pipeline')
  const [formOpen,  setFormOpen]  = useState(false)
  const [editing,   setEditing]   = useState(null)   // null = new, object = edit

  const {
    opportunities,
    kpis,
    addOpportunity,
    updateOpportunity,
    deleteOpportunity,
    dismissFollowUp,
    closeOpportunity,
  } = useOpportunities()

  function openNew()        { setEditing(null);  setFormOpen(true) }
  function openEdit(opp)    { setEditing(opp);   setFormOpen(true) }
  function closeForm()      { setFormOpen(false); setEditing(null)  }

  function handleSave(data) {
    if (editing?.id) {
      updateOpportunity(editing.id, data)
    } else {
      addOpportunity(data)
    }
    closeForm()
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddClick={openNew}
        overdueCount={kpis.overdueFollowUps}
      />

      <main
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '28px 24px',
        }}
      >
        {activeTab === 'pipeline' && (
          <OpportunityList
            opportunities={opportunities}
            onEdit={openEdit}
            onClose={closeOpportunity}
            onDelete={deleteOpportunity}
          />
        )}

        {activeTab === 'reminders' && (
          <FollowUpReminders
            opportunities={opportunities}
            onSnooze={dismissFollowUp}
            onClose={closeOpportunity}
          />
        )}

        {activeTab === 'kpis' && (
          <KPIDashboard
            kpis={kpis}
            opportunities={opportunities}
          />
        )}
      </main>

      {formOpen && (
        <OpportunityForm
          initial={editing}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}
    </div>
  )
}
