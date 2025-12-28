// this file will hold database connection logic
const {Pool} = require('pg');

const pool= new Pool(
    {user : 'postgres',
    host: 'localhost',
    database: 'esther_farmproduce_store',
    port: 5432,
    password: 'esterk'
    

}
)

module.exports= {
    query:(text, parameter)=>{
        return  pool.query(text, parameter)
       
    }
}