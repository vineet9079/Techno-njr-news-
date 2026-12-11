import React, { useState } from 'react';
import StudioLayout from '../layouts/StudioLayout';
import EditorialDashboard from '../modules/publishing/EditorialDashboard';
import ArticleManager from '../modules/publishing/ArticleManager';
import EditorialWorkflowQueue from '../modules/publishing/EditorialWorkflowQueue';
import FlipbookStudioPro from '../modules/flipbook/FlipbookStudioPro';
import MediaEditingStudio from '../modules/media-studio/MediaEditingStudio';
import SmartDocumentStudio from '../modules/document-studio/SmartDocumentStudio';
import DisplayAutomationCentre from '../modules/publishing/DisplayAutomationCentre';
import PortalContentManagers from '../modules/publishing/PortalContentManagers';
import AnalyticsModule from '../modules/analytics/AnalyticsModule';

export default function PublishingStudioPage() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <StudioLayout activeTab={activeTab} onSelectTab={setActiveTab}>
      {activeTab === 'dashboard' && <EditorialDashboard onNavigateTab={setActiveTab} />}
      {activeTab === 'articles' && <ArticleManager />}
      {activeTab === 'workflow' && <EditorialWorkflowQueue />}
      {activeTab === 'flipbook' && <FlipbookStudioPro />}
      {activeTab === 'media' && <MediaEditingStudio />}
      {activeTab === 'documents' && <SmartDocumentStudio />}
      {activeTab === 'display' && <DisplayAutomationCentre />}
      {activeTab === 'managers' && <PortalContentManagers />}
      {activeTab === 'analytics' && <AnalyticsModule />}
    </StudioLayout>
  );
}
