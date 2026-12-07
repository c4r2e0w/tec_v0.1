import { stationModel } from '../data/stationModel'

const TABLES = ['equipment', 'equipment_types', 'technology_systems', 'equipment_systems', 'workplaces']

export function getLocalEngineeringModel() {
  return stationModel
}

export async function readSupabaseSnapshot(supabase) {
  if (!supabase) return { state: 'offline', model: stationModel, snapshot: null, errors: [] }
  const results = await Promise.all(TABLES.map((table) => supabase.from(table).select('*').limit(10000)))
  const errors = results.flatMap((result, index) => result.error ? [`${TABLES[index]}: ${result.error.message}`] : [])
  return {
    state: errors.length ? 'sync-error' : 'connected',
    model: stationModel,
    snapshot: Object.fromEntries(TABLES.map((table, index) => [table, results[index].data || []])),
    errors,
  }
}
