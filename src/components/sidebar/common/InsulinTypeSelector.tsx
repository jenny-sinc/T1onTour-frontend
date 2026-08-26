import React, { useState } from 'react';
import { Form, Accordion, Badge } from 'react-bootstrap';
import ToolTip from './ToolTip';
import { INSULIN_GROUPS, InsulinGroup } from '../../../data/insulinData';

interface InsulinTypeSelectorProps {
    selectedIds: string[]; // Array of selected string IDs e.g. ['lantus', 'novorapid']
    onChange: (updatedIds: string[]) => void;
    tooltipText?: string;
}

export const InsulinTypeSelector = ({ selectedIds, onChange, tooltipText }: InsulinTypeSelectorProps) => {
    // ─── STATE TO TRACK "SHOW MORE" TOGGLE ──────────────────────────────────
    const [showMore, setShowMore] = useState(false);

    // Toggle a single brand on or off
    const handleToggleItem = (id: string) => {
        if (selectedIds.includes(id)) {
            onChange(selectedIds.filter(item => item !== id));
        } else {
            onChange([...selectedIds, id]);
        }
    };

    // Toggle an entire specific category group at once
    const handleToggleGroup = (group: InsulinGroup, isChecked: boolean) => {
        const groupIds = group.items.map(item => item.id);
        if (isChecked) {
            // Merge group IDs into active state without creating duplicates
            const merged = Array.from(new Set([...selectedIds, ...groupIds]));
            onChange(merged);
        } else {
            // Strip group IDs away from state
            onChange(selectedIds.filter(id => !groupIds.includes(id)));
        }
    };

    // Toggle every single item across all groups
    const handleSelectAll = (isChecked: boolean) => {
        if (isChecked) {
            const allIds = INSULIN_GROUPS.flatMap(group => group.items.map(i => i.id));
            onChange(allIds);
        } else {
            onChange([]);
        }
    };

    const totalAvailableItems = INSULIN_GROUPS.flatMap(g => g.items).length;
    const isAllGlobalSelected = selectedIds.length === totalAvailableItems;
    const isGlobalIndeterminate = selectedIds.length > 0 && !isAllGlobalSelected;

    // ─── SPLIT CATEGORIES BY POPULARITY ─────────────────────────────────────
    // Assumes array index order: [0: rapid, 1: long, 2: intermediate, 3: soluble, 4: biphasic]
    const primaryGroups = INSULIN_GROUPS.slice(0, 2);
    const advancedGroups = INSULIN_GROUPS.slice(2);

    // Helper method to keep accordion item rendering clean and shared
    const renderAccordionItem = (group: InsulinGroup) => {
        const groupItemIds = group.items.map(i => i.id);
        const chosenInGroup = group.items.filter(i => selectedIds.includes(i.id));

        const isAllGroupChecked = groupItemIds.every(id => selectedIds.includes(id));
        const isGroupIndeterminate = chosenInGroup.length > 0 && !isAllGroupChecked;

        return (
            <Accordion.Item eventKey={group.id} key={group.id}>
                <Accordion.Header>
                    <div className="d-flex align-items-center justify-content-between w-100 pe-3" onClick={(e) => e.stopPropagation()}>
                        {/* Category Section Master Checkbox */}
                        <Form.Check
                            type="checkbox"
                            id={`group-chk-${group.id}`}
                            label={<span className="small text-dark">{group.categoryName}</span>}
                            checked={isAllGroupChecked}
                            onChange={(e) => handleToggleGroup(group, e.target.checked)}
                            ref={(el: HTMLInputElement | null) => { if (el) el.indeterminate = isGroupIndeterminate; }}
                        />
                        {chosenInGroup.length > 0 && (
                            <Badge bg="primary" pill className="ms-2 small">
                                {chosenInGroup.length}
                            </Badge>
                        )}
                    </div>
                </Accordion.Header>
                <Accordion.Body className="bg-light-subtle py-2">
                    <div className="d-flex flex-column gap-1 ms-2">
                        {group.items.map((item) => (
                            <Form.Check
                                key={item.id}
                                type="checkbox"
                                id={`item-chk-${item.id}`}
                                label={
                                    <span className="small text-body">
                                        <strong>{item.brandName}</strong>
                                        {item.genericName && ` (${item.genericName})`}
                                    </span>
                                }
                                checked={selectedIds.includes(item.id)}
                                onChange={() => handleToggleItem(item.id)}
                            />
                        ))}
                    </div>
                </Accordion.Body>
            </Accordion.Item>
        );
    };

    return (
        <Form.Group className="mb-3">
            <Form.Label>
                Insulin Type
                {tooltipText && <ToolTip text={tooltipText} />}
            </Form.Label>

            <div className="d-flex align-items-center justify-content-between mb-3">
                <Form.Check
                    type="checkbox"
                    id="master-select-all"
                    label={<span>All Insulins</span>}
                    checked={isAllGlobalSelected}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    ref={(el: HTMLInputElement | null) => { if (el) el.indeterminate = isGlobalIndeterminate; }}
                />
                <Badge bg="secondary" className="small">{selectedIds.length} Selected</Badge>
            </div>

            <Accordion flush className="border rounded bg-white">
                {primaryGroups.map((group) => renderAccordionItem(group))}
                {showMore && advancedGroups.map((group) => renderAccordionItem(group))}
            </Accordion>

            {/* 3. Small text trigger link positioned directly under the accordion box */}
            <div className="mt-2 text-start">
                <span
                    role="button"
                    className="small text-primary-emphasis fw-semibold"
                    style={{ cursor: 'pointer', textDecoration: 'underline' }}
                    onClick={() => setShowMore(!showMore)}
                >
                    {showMore ? "Show fewer" : "Show more"} insulin types
                </span>
            </div>
        </Form.Group>
    );
};
