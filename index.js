import { createClient } from '@supabase/supabase-js'

// Reemplaza los valores de abajo con los que copiaste de Supabase en el Paso 2
const supabaseUrl = 'https://wdkeqnvzmdhygrzygrdz.supabase.co'
const supabaseKey = 'sb_publishable_9QfhhJVe0Y5KxSoYVOWl2A_s2dpBtGA'
const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
    const { data, error } = await supabase
        .from('estudiantes')
        .select('*')

    if (error) {
        console.log('Error:', error)
    } else {
        console.log('Datos de estudiantes:', data)
    }
}

obtenerEstudiantes()