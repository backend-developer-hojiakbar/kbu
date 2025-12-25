import React from 'react';
import ReactDOM from 'react-dom';
import { UniversalAccessIcon, SpeakerWaveIcon, ArrowPathIcon, PlusIcon, MinusIcon } from '../constants';
import { useTranslation } from '../utils/translation'; // Added import

interface AccessibilityPanelProps {
    isOpen: boolean;
    isHighContrast: boolean;
    fontSize: number; // Represents steps from -2 to 4
    handlers: {
        toggleHighContrast: () => void;
        increaseFont: () => void;
        decreaseFont: () => void;
        resetAccessibility: () => void;
    };
}

const AccessibilityPanel: React.FC<AccessibilityPanelProps> = ({ isOpen, isHighContrast, fontSize, handlers }) => {
    const { t } = useTranslation(); // Added translation hook

    const handleTextToSpeech = () => {
        const selection = window.getSelection();
        const selectedText = selection?.toString().trim();
        
        if (selectedText) {
            // Stop any ongoing speech
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(selectedText);
            utterance.lang = 'uz-UZ';
            window.speechSynthesis.speak(utterance);
        } else {
            alert(t("accessibilityPanel.alerts.selectText"));
        }
    };

    if (!isOpen) {
        return null;
    }

    const panelContent = (
        <div className="access-panel-container-header" role="dialog" aria-modal="true" aria-labelledby="access-panel-title">
            <div className="access-panel animate-fade-in-down">
                <div className="access-panel-header">
                    <h3 id="access-panel-title">{t("accessibilityPanel.title")}</h3>
                    <button 
                        onClick={handlers.resetAccessibility} 
                        className="p-1 rounded-full text-medium-gray hover:bg-gray-200"
                        aria-label={t("accessibilityPanel.resetSettings")}
                        title={t("accessibilityPanel.resetSettings")}
                    >
                        <ArrowPathIcon className="w-5 h-5" />
                    </button>
                </div>

                {/* High Contrast */}
                <div className="access-control">
                    <label htmlFor="high-contrast-toggle">{t("accessibilityPanel.highContrast.label")}</label>
                    <label className="switch">
                        <input 
                            id="high-contrast-toggle"
                            type="checkbox" 
                            checked={isHighContrast}
                            onChange={handlers.toggleHighContrast}
                        />
                        <span className="slider"></span>
                    </label>
                </div>
                
                {/* Font Size */}
                <div className="access-control">
                    <label>{t("accessibilityPanel.fontSize.label")}</label>
                    <div className="flex items-center gap-1">
                        <button onClick={handlers.decreaseFont} disabled={fontSize <= -2} className="p-1 rounded-md bg-gray-200 disabled:opacity-50" aria-label={t("accessibilityPanel.fontSize.decrease")}>
                            <MinusIcon className="w-5 h-5"/>
                        </button>
                        <span className="w-6 text-center font-bold text-dark-gray">{fontSize > 0 ? `+${fontSize}` : fontSize}</span>
                        <button onClick={handlers.increaseFont} disabled={fontSize >= 4} className="p-1 rounded-md bg-gray-200 disabled:opacity-50" aria-label={t("accessibilityPanel.fontSize.increase")}>
                            <PlusIcon className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
                
                {/* Text to Speech */}
                <div className="access-control">
                     <label>{t("accessibilityPanel.textToSpeech.label")}</label>
                     <button 
                        onClick={handleTextToSpeech}
                        className="p-2 rounded-md bg-gray-200 hover:bg-gray-300"
                        aria-label={t("accessibilityPanel.textToSpeech.readSelected")}
                     >
                        <SpeakerWaveIcon className="w-5 h-5" />
                     </button>
                </div>
            </div>
        </div>
    );

    const portalRoot = document.getElementById('accessibility-panel-root');
    return portalRoot ? ReactDOM.createPortal(panelContent, portalRoot) : null;
};

export default AccessibilityPanel;