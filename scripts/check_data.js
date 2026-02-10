
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

// Load .env
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const supabaseUrl = process.env.PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase credentials in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkData() {
    console.log('--- Checking Colonias ---');
    const { data: colonias, error: colError } = await supabase
        .from('colonias')
        .select('id, nombre, cantidad_gatos_estimada');

    if (colError) {
        console.error('Error fetching colonias:', colError);
        return;
    }
    console.log(`Found ${colonias.length} colonias:`);
    console.table(colonias);

    if (colonias.length === 0) {
        console.log('No colonias found. Seed data might not have run.');
        return;
    }

    console.log('\n--- Checking Gatos ---');
    const { data: gatos, error: gatError } = await supabase
        .from('gatos')
        .select('id, nombre, colonia_id, edad_estimada');

    if (gatError) {
        console.error('Error fetching gatos:', gatError);
        return;
    }
    console.log(`Found ${gatos.length} gatos:`);
    console.table(gatos);

    console.log('\n--- Verifying Linkage ---');
    for (const colonia of colonias) {
        const catsInColony = gatos.filter(g => g.colonia_id === colonia.id);
        console.log(`Colonia '${colonia.nombre}' (ID: ${colonia.id}) has ${catsInColony.length} cats linked.`);
    }
}

checkData();
