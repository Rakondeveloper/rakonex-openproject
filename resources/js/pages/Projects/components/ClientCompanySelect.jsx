import {
  CloseButton,
  Combobox,
  Divider,
  Group,
  InputBase,
  ScrollArea,
  Text,
  useCombobox,
} from '@mantine/core';
import { IconCheck, IconPlus } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

const ADD_NEW_VALUE = '__add_new_company__';

export default function ClientCompanySelect({
  companies,
  value,
  onChange,
  error,
  canCreate = false,
  onAddNew,
}) {
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  const selectedOption = companies.find(item => item.value === value);
  const [search, setSearch] = useState(selectedOption?.label || '');

  useEffect(() => {
    setSearch(selectedOption?.label || '');
  }, [value, selectedOption?.label]);

  const normalizedSearch = search.trim().toLowerCase();
  const isShowingSelectedLabel =
    selectedOption && search.trim() === selectedOption.label.trim();

  const filteredCompanies = isShowingSelectedLabel
    ? companies
    : companies.filter(item => item.label.toLowerCase().includes(normalizedSearch));

  const handleOptionSubmit = val => {
    if (val === ADD_NEW_VALUE) {
      combobox.closeDropdown();
      onAddNew?.(isShowingSelectedLabel ? '' : search.trim());
      setSearch(selectedOption?.label || '');
      return;
    }

    const picked = companies.find(item => item.value === val);
    onChange(val);
    setSearch(picked?.label || '');
    combobox.closeDropdown();
  };

  return (
    <Combobox store={combobox} withinPortal={false} onOptionSubmit={handleOptionSubmit}>
      <Combobox.Target>
        <InputBase
          label='Client / Company'
          placeholder='Search and select client company'
          required
          error={error}
          value={search}
          rightSection={
            value ? (
              <CloseButton
                size='sm'
                onMouseDown={event => event.preventDefault()}
                onClick={() => {
                  onChange('');
                  setSearch('');
                }}
                aria-label='Clear selected company'
              />
            ) : (
              <Combobox.Chevron />
            )
          }
          rightSectionPointerEvents={value ? 'all' : 'none'}
          onClick={() => combobox.openDropdown()}
          onFocus={() => combobox.openDropdown()}
          onBlur={() => {
            combobox.closeDropdown();
            setSearch(selectedOption?.label || '');
          }}
          onChange={event => {
            combobox.openDropdown();
            combobox.updateSelectedOptionIndex();
            setSearch(event.currentTarget.value);
          }}
        />
      </Combobox.Target>

      <Combobox.Dropdown>
        {canCreate && (
          <>
            <Combobox.Option value={ADD_NEW_VALUE}>
              <Group gap={8} py={2}>
                <IconPlus size={15} stroke={2} />
                <Text size='sm' fw={600}>
                  Add New Company
                </Text>
              </Group>
            </Combobox.Option>
            <Divider my={4} />
          </>
        )}

        <Combobox.Options>
          <ScrollArea.Autosize mah={240} type='scroll'>
            {filteredCompanies.length > 0 ? (
              filteredCompanies.map(item => (
                <Combobox.Option
                  key={item.value}
                  value={item.value}
                  active={item.value === value}
                >
                  <Group justify='space-between' wrap='nowrap'>
                    <Text size='sm' truncate>
                      {item.label}
                    </Text>
                    {item.value === value && <IconCheck size={15} stroke={1.8} />}
                  </Group>
                </Combobox.Option>
              ))
            ) : (
              <Combobox.Empty>
                <Text size='sm' c='dimmed'>
                  No company found
                </Text>
              </Combobox.Empty>
            )}
          </ScrollArea.Autosize>
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
}
