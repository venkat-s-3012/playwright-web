import { parse } from 'csv-parse/sync'
import fs from 'fs'


export function readCsvFile(filepath:string):Record<string, string>[]{
    return parse(fs.readFileSync(filepath),{
        columns:true,
        skip_empty_lines:true,
        skip_records_with_empty_values:true
    })

}