
/*

data engineer: taking raw data, refine that and deliver in form of data models
               raw data pe transformation lgaoge and serve to stakeholders

workflow of data engineer: data production, but data is actually garbage so you transform and cook and then you serve the data
 
data generation: api means connector 
                 data generate kroge to storage me dalte ho, data kahi se bhi bnskta h from like even a click etc
                 data storage can be sql, relational, nosql etc etc

data transformation: db stores ko manage toh data base administrator use krta h so noww your main work is data transformation
                 link krna, manage krna, 

data serving: isme bhi alg alg stake holders ko alg alg tarike se serve krna h 
              hence you create data models

anology of chef

upstream vs downstream:
upstream hogaa aapkaa dba, software developer and data jahaa se aata h
downstream would be to whom you are serving data: data analyst, data scientist, manager etc

oltp vs olap
dono ko db bolte h but reality is difference

online transactional process vs online analytical proces

oltp: they just take data and write data somewhere in the database
      like mainly transactional format: aata h jaata h, one by one
      mainly crud operations
      very much efficient for writes and updates....in chunks
      eg relational: msql,postgresql, etc
      managed by dbas by using concept called modelling--> normalisation 1nf, 2nf, 3nf etc etc
      data engineers are not responsible for this

olap: also known as data warehouse
      efficient enough for reads kyuki oltp me data to storee hota h bht large volume me heavy data
      soo how will u pull heavy data 

      so we create data warehouse olap dbs....so reports heavy ki jagah apna data warehouse se data lega
      so we dont use normalisation tarikaa
      name of the modelling is dimensional modelling....
      so you are owner of this person
      eg wherescape red, snowflake etc

extracting from oltp-> transform-> loading to olap
eta : extract transform load

hum ye cheez brr brr ni kregee: if source every hour change hoga to brr brr change ni kroge so u create the pipelines...isi ko kehte h etl pipelines
                                jisme mainly extract hota h , transform hoga and load hoga through pipelines hence no manual work
 
data warehouse and layers:
source se data warehouse me data pura ni jaata, layers me jata h
oltp db se olap me layers me aega staging + core

staging: extract and pull to staging layer
from that u transform from that staging layer

and then that core layer: that has facts and dimensions

why staging: query ni krna from db directly as store krdegaaa and then 2 layers
transient: jo change hota rehta h
persistent: to preserve the data jo brr brr use horhaa h

incremental loading: related to staging and core layer
ab maanlo oltp me new data again hota h to ek brr store hochuka h in data warehouse data model bnchuke h to again sara kyu krnaa
kyu itni computation bdhaani h rather normal jo load ni huaa usi ko kroo naa in coree and then addd
isi ko bolte h incremental

so we dont pull again and again

DIMENSIONAL MODELLING:
modelling technique jisme we have fact table and dimension linked to fact table

for fact table: we only store numeric values jse price, bill etc etc qty, weight all that info jisme nos h vo jate h fact me
                and baaki jate h dimensions me
                product name, product cat etc
                alg alg dim productDim, customerDim.....it is denormalised
                algg algg dimensions based on table

                this is called star schema
                we have 2 types of model: star schema vs snowflake schema
                

                then snowflake schema: 2 dim (when u have hierarchy of dimensions and then pointing to fact table) then that is snowflake


slowly changing dimensions:
type0, type1, type2, type3

dimension me b change hona chahiee if any data changes.....
type0 :: assume ki dim table change ni hoga...

type1 :: 

productid name product_cat
1      honey    food
2      shirt    clothing
3      comb     clothing ....if isey change krnaa pde to

type 1: upsert -> update and insert
        overwrite krnaa h vo automatically link hojaegaa with timee
        no history maintain
        even if new values aati h tooo insert krega and if already exist krti h to update krdegaa isilie kehte h upsert
        
type 2: if history preserve krni ho....dim ko design krte h in specialised way
        table me more cols....startdate, expdate (infinity hoti h ), inuse (yes/no)
        so new row bnegiii vooo so comb clothing...start, end hoga inuse no and then new row added
        4. comb hair new start date, infinite end date and in use

type 3: it doesnt preserve history but preserve prev value....prod_cat, prev_prod_cat ...value same rehtii h but if we change so purani vahi rehti h and new change hojatii h

DATA LAKE: data warehouse with only structured: tables, cols etc
            jse data bdha, to structured me zruri ni to orr b types hote h structured, unstructured vgra vgraaa

            architecture so good ki now we make reports, data science etc

            semi structured: csv, json etc etc

            data lake vs data warehouse
            
            data format (structured,unstur,semistruc in raw format) doesnt matter source and structure of data vs only structured ..quantitative metrics and data transformed and cleaned
            
            schema definition(after data is stored- agility and data capture easy schema on read vs prior to store data requires work at start, gives performance, security and integration -- schema on write)

            price and performance: low cost results better vs high and query is time consuming

            why warehouse?:
            coz now in era of lakehouse
            
data lakehouse....data warehouse is best for reporting
            take best of both
            data residing in delta lake coz its cheap and all types of data 
            on top of that metadata layer/abstraction layer
            tabular format 

            so we are making dim model for data residing in deltalake
            so bss data stored in delta lake baaki sb same h dim modeling, type1, typ2, facts, etl, incremental loading

A data warehouse stores clean, structured data for fast business intelligence (BI) and SQL reporting; a data lake stores raw structured, semi-structured, and unstructured data cheaply for flexibility and machine learning; and a data lakehouse combines low-cost object storage with warehouse-style ACID transactions, governance, and performance for both BI and AI workloads.

Key Differences

• Data Type & Schema: Data warehouses use schema-on-write for structured, vetted data. Data lakes use schema-on-read for raw structured, semi-structured, and unstructured data. Data lakehouses store all data types in open formats while supporting schema enforcement and evolution.
• Primary Use Cases: Data warehouses power dashboards, reporting, and consistent business metrics. Data lakes fit data science, machine learning, streaming, and archiving raw data. Data lakehouses support unified BI, SQL analytics, and AI/ML without duplicating data.
• Data Management & Performance: Data warehouses offer fast SQL queries and high data quality, often at higher storage and maintenance costs. Data lakes offer low-cost, scalable storage, but can suffer from slower queries, governance gaps, and data quality issues if unmanaged. Data lakehouses add metadata, versioning, and ACID transactions over object storage to improve reliability and query speed.
• Common Examples: Data warehouses include Snowflake, Google BigQuery, and Amazon Redshift. Data lakes run on cloud object storage such as Amazon S3 or Azure Data Lake Storage. Lakehouse implementations use formats and platforms like Delta Lake, Apache Iceberg, Apache Hudi, Databricks, and Microsoft Fabric.

query data using normal sql 

FILE FORMATS:

row based: csv, avro -- row by row stored hota h in disk- in oltp -- more in writing/updating data  
column based: parquet,orc eg--- column wise disk ke basis pee....more in olap sides, faster reads, 


row and col is how data is stored in disk

delta format: open table format...build on top of parquet format and transaction layer ki trh act also
              delta me same hi h parquet but we also get transaction log...every single info is stored in transaction log....we can use versioning
              with transaction log we can time travel -- one of the super powers

              allows to evolve with schemas as well.....6th col b insert krrskte ho it is called schma evolution

              3rd power: acid powers also for this type of data in datalakes etc

              transaction log me hoti h json files

BIG DATA:  large amount of data, generally sb big data h bht large
           frameworks h bhtt jse kafka: streaming, real time
                                 apache airflow: orchestration me diff logics, order of pipelines
                                 apache hive: create tables like sql using big data
                                 apache spark: demand (later)
                                 data bricks: mgmt for spark managing its clusters etc

                                 apache spark: distributed computing with spark
                                               we ask multiple machines (cluster) not just one machine....power ajaegiii orr zyadaa and thats cluster
                                               spark ko data diaa...spark has driver node (brain that orchestrates) and divides whole task to other rest machines carry out the architecture
                                               those rest are worker nodes...
                                               submitted work to driver node and then that will be transformed to machines and ese data jaata h

CLOUD DATA ENGINEERING: 3 big players: azure microsoft, aws amazon, gcp google
                        rather than using your hardware u store data remotely.....he gives you capability rather than you owning servers
                        automatic scaling me helpful, faster and less expensive
                        charging only for PCs....
                        data sb secure rhega assured 

             
 
*/