export const stationModel = {
  version: 1,
  station: { id: 'ust-ilimsk-chp', code: 'UITEC', name: 'Усть-Илимская ТЭЦ' },
  departments: [
    { id: 'ktc', name: 'Котлотурбинный цех' },
    { id: 'ktc-boiler', parentId: 'ktc', name: 'Котельное отделение' },
    { id: 'ktc-turbine', parentId: 'ktc', name: 'Турбинное отделение' },
  ],
  workplaces: [
    { id: 'ctsup-t-1', code: 'ЦТЩУпт-1', departmentId: 'ktc-turbine', equipmentIds: ['ta-1'], note: 'ТА-1, сетевые установки' },
    { id: 'ctsup-t-2', code: 'ЦТЩУпт-2', departmentId: 'ktc-turbine', equipmentIds: ['ta-3'] },
    { id: 'ctsup-t-3', code: 'ЦТЩУпт-3', departmentId: 'ktc-turbine', equipmentIds: ['ta-4', 'ta-5'] },
    { id: 'ctsup-t-4', code: 'ЦТЩУпт-4', departmentId: 'ktc-turbine', equipmentIds: ['ta-6'], note: 'Дублирование управления сетями' },
  ],
  systems: [
    { id: 'boiler-units', name: 'Котлоагрегаты' },
    { id: 'turbine-units', name: 'Турбоагрегаты' },
    { id: 'feedwater', name: 'Питательный тракт' },
    { id: 'main-steam', name: 'Главный паропровод' },
    { id: 'steam-18', name: 'Пар 18 ата', confirmation: 'unverified' },
    { id: 'steam-8', name: 'Пар 8 ата', confirmation: 'unverified' },
  ],
  equipment: [
    ...Array.from({ length: 7 }, (_, index) => ({
      id: `ka-${index + 1}`, code: `КА-${index + 1}`, name: `Котлоагрегат №${index + 1}`,
      model: 'БКЗ-420', stationNumber: String(index + 1), type: 'boiler', departmentId: 'ktc-boiler', systemIds: ['boiler-units'],
      confirmation: index === 5 ? 'source-list-only' : 'confirmed',
      note: index === 5 ? 'Есть в исходном перечне станции; отсутствовал в проверенном реестре equipment.' : '',
    })),
    { id: 'ta-1', code: 'ТА-1', name: 'Турбоагрегат №1', model: 'ПТ-60', stationNumber: '1', type: 'turbine', departmentId: 'ktc-turbine', systemIds: ['turbine-units'], workplaceId: 'ctsup-t-1', confirmation: 'confirmed' },
    { id: 'ta-3', code: 'ТА-3', name: 'Турбоагрегат №3', model: 'Т-100', stationNumber: '3', type: 'turbine', departmentId: 'ktc-turbine', systemIds: ['turbine-units'], workplaceId: 'ctsup-t-2', confirmation: 'confirmed' },
    { id: 'ta-4', code: 'ТА-4', name: 'Турбоагрегат №4', model: 'Р-50', stationNumber: '4', type: 'turbine', departmentId: 'ktc-turbine', systemIds: ['turbine-units'], workplaceId: 'ctsup-t-3', confirmation: 'confirmed' },
    { id: 'ta-5', code: 'ТА-5', name: 'Турбоагрегат №5', model: 'Т-100', stationNumber: '5', type: 'turbine', departmentId: 'ktc-turbine', systemIds: ['turbine-units'], workplaceId: 'ctsup-t-3', confirmation: 'confirmed' },
    { id: 'ta-6', code: 'ТА-6', name: 'Турбоагрегат №6', model: 'Т-185', stationNumber: '6', type: 'turbine', departmentId: 'ktc-turbine', systemIds: ['turbine-units'], workplaceId: 'ctsup-t-4', confirmation: 'confirmed' },
    ...Array.from({ length: 7 }, (_, index) => ({ id: `deaerator-7ata-${index + 1}`, code: `Д7АТА-${index + 1}`, name: `Деаэратор 7 ата №${index + 1}`, stationNumber: String(index + 1), type: 'deaerator', departmentId: 'ktc-turbine', systemIds: ['feedwater'], confirmation: 'source-list-only' })),
    ...Array.from({ length: 7 }, (_, index) => ({ id: `pen-${index + 1}`, code: `ПЭН-${index + 1}`, name: `Питательный электронасос №${index + 1}`, stationNumber: String(index + 1), type: 'feed-pump', departmentId: 'ktc-turbine', systemIds: ['feedwater'], confirmation: 'source-list-only' })),
    { id: 'ospvd-1', code: 'ОСПВД-1', name: 'Общестанционный ПВД №1', type: 'heater', departmentId: 'ktc-turbine', systemIds: ['feedwater'], confirmation: 'confirmed', note: 'Установлен на напоре ПЭН-1.' },
    { id: 'ospvd-2', code: 'ОСПВД-2', name: 'Общестанционный ПВД №2', type: 'heater', departmentId: 'ktc-turbine', systemIds: ['feedwater'], confirmation: 'confirmed', note: 'Установлен на напоре ПЭН-7.' },
    { id: 'steam-main', code: 'ГП', name: 'Главный паропровод', type: 'pipeline', departmentId: 'ktc', systemIds: ['main-steam'], confirmation: 'source-list-only' },
    { id: 'collector-18-1', code: 'К18-1', name: 'Коллектор 18 ата №1', type: 'collector', departmentId: 'ktc', systemIds: ['steam-18'], confirmation: 'source-list-only' },
    { id: 'collector-18-2', code: 'К18-2', name: 'Коллектор 18 ата №2', type: 'collector', departmentId: 'ktc', systemIds: ['steam-18'], confirmation: 'source-list-only' },
    { id: 'collector-8-1', code: 'К8-1', name: 'Коллектор 8 ата №1', type: 'collector', departmentId: 'ktc', systemIds: ['steam-8'], confirmation: 'source-list-only' },
    { id: 'collector-8-2', code: 'К8-2', name: 'Коллектор 8 ата №2', type: 'collector', departmentId: 'ktc', systemIds: ['steam-8'], confirmation: 'source-list-only' },
  ],
  geometry: {
    groups: [
      { id: 'boilers', title: 'КОТЕЛЬНОЕ ОТДЕЛЕНИЕ', x: 35, y: 75, w: 275, equipmentIds: ['ka-1','ka-2','ka-3','ka-4','ka-5','ka-6','ka-7'] },
      { id: 'steam', title: 'ПАРОВЫЕ СИСТЕМЫ', x: 345, y: 75, w: 285, equipmentIds: ['steam-main','collector-18-1','collector-18-2','collector-8-1','collector-8-2'] },
      { id: 'turbines', title: 'ТУРБИННОЕ ОТДЕЛЕНИЕ', x: 665, y: 75, w: 275, equipmentIds: ['ta-1','ta-3','ta-4','ta-5','ta-6'] },
      { id: 'feedwater', title: 'ПИТАТЕЛЬНЫЙ ТРАКТ', x: 975, y: 75, w: 275, equipmentIds: ['deaerator-7ata-1','pen-1','ospvd-1','ospvd-2'] },
    ],
    lanes: [
      { id: 'main-steam', y: 535, color: '#ef6c58', name: 'ОСТРЫЙ ПАР' },
      { id: 'steam-18', y: 585, color: '#b08bf0', name: 'ПАР 18 ата' },
      { id: 'steam-8', y: 635, color: '#a78bfa', name: 'ПАР 8 ата' },
      { id: 'feedwater', y: 685, color: '#35a4dc', name: 'ПИТАТЕЛЬНАЯ ВОДА' },
    ],
  },
  sources: [{ id: 'task-2026-12-07', title: 'Исходные данные задания на реорганизацию', kind: 'provided-requirements' }],
}

export const equipmentById = new Map(stationModel.equipment.map((item) => [item.id, item]))
