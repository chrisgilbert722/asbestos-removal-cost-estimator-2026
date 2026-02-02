import React from 'react';
import type { AsbestosInput } from '../logic/asbestosCalculations';

interface InputCardProps {
    values: AsbestosInput;
    onChange: (field: keyof AsbestosInput, value: string | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="asbestosLocation">Asbestos Location</label>
                    <select
                        id="asbestosLocation"
                        value={values.asbestosLocation}
                        onChange={(e) => onChange('asbestosLocation', e.target.value)}
                    >
                        <option value="flooring">Flooring (tile, vinyl)</option>
                        <option value="popcorn-ceiling">Popcorn Ceiling</option>
                        <option value="insulation">Insulation (attic / walls)</option>
                        <option value="pipe-insulation">Pipe Insulation</option>
                        <option value="siding">Siding / Exterior</option>
                        <option value="whole-structure">Whole Structure</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="areaSize">Area Size</label>
                    <select
                        id="areaSize"
                        value={values.areaSize}
                        onChange={(e) => onChange('areaSize', e.target.value)}
                    >
                        <option value="small">Small (under 100 sq ft)</option>
                        <option value="medium">Medium (100–500 sq ft)</option>
                        <option value="large">Large (500–1,500 sq ft)</option>
                        <option value="extensive">Extensive (1,500+ sq ft)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="propertyType">Property Type</label>
                    <select
                        id="propertyType"
                        value={values.propertyType}
                        onChange={(e) => onChange('propertyType', e.target.value)}
                    >
                        <option value="apartment">Apartment</option>
                        <option value="single-family">Single-Family Home</option>
                        <option value="commercial">Commercial Building</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="accessibility">Accessibility</label>
                    <select
                        id="accessibility"
                        value={values.accessibility}
                        onChange={(e) => onChange('accessibility', e.target.value)}
                    >
                        <option value="easy">Easy Access</option>
                        <option value="moderate">Moderate Access</option>
                        <option value="difficult">Difficult Access</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="urgency">Timeline</label>
                    <select
                        id="urgency"
                        value={values.urgency}
                        onChange={(e) => onChange('urgency', e.target.value)}
                    >
                        <option value="standard">Standard Timeline</option>
                        <option value="urgent">Urgent (before renovation/sale)</option>
                    </select>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                <div className="checkbox-group">
                    <input
                        type="checkbox"
                        id="testingRequired"
                        checked={values.testingRequired}
                        onChange={(e) => onChange('testingRequired', e.target.checked)}
                    />
                    <label htmlFor="testingRequired">Professional Testing Required (lab confirmation)</label>
                </div>
            </div>
        </div>
    );
};
