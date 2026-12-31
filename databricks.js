

/* databricks learning

what is apache spark....
 
databricks why? : we need clusters right...we need to make communication and sb kch
                  so databricks handle krleta h khud, 
                  cluster ya session yaa kch bhi ni bnanaa tumhe bss size bnana h vo datbricks khud krlega + notebook leekee aaya

                  with time bht updates aee
                  one stop solution bngyaa h

                  databricks is the sol built on apache spark

unity catalog and unity metastore? : hierarchy hoti h cheezo ki phle aata h unity metastore
                  
                metastore is loc where u put metadata...metadata about catalogs,schema,tables etc
                centralised location hoti h yeee

                within metastore we get a lot of things
                a catalog within unity metastore is called unity catalog

                all are interrelated

                catalog?: database jse bnate h vse hi hum catalog bnate h catalog->schema->tables/views/functions and even models/volumes etc etcc

                advantage: u get centalised loc for data governenace...3 level naming space likh sktee ho
                           u know from where u are fetching
                volume me u can govern raw data as well, if u dump in cloud storage

                within metastore, catalog hi ni bht kch hote h jse external location (azure connect etc)
                                  clean room bhi krrskte ho:area to share data outside only some, collaborate

                u dont need to manage sb easier hojaegaaaa issee

                so unity catalog: one centralised unified governance for ai and data solutions....jo ap catalog option me new bnate ho vahi hotiii h

                unity metastore kaha se dkhoge?: details me jaana catalog me...settings p jaana datalog p and then metastore p janaa
                unity catalog jo b bnaogee vo metastore me attach hojaegaaa

databricks volume?: nutshell way to govern files, suppose cloud account h and files h csv,excel etc, parquet, json etc
                ye to cloud me h not in dbks but with this u can register, volume me folder register krte ho then any user can query in databricks
                u can access the files same way u can access the tables thatss it

                volume jb bnate ho to managed me files dump kroge to defaultt file loc and if external to 3rd party location lgegaa usme
                simple upload krna ho to managed else external 

databricks architecture---> serverless architecture
                2 components of architecture h humpee...control plain and compute plain

                control plain: ui, profile,databricks, everything managed by databricks, backend services whatever we see in application (daabricks not cloud) etc
                compute : we are using compute....where data is processed.... compute 2 hote h classic compute h orr serverless compute....

                classic compute: dbks account hoga usme control plane hota h....cloud account bhi hoga jisme rsources b hogee...all the compute jo hum krre h these will be on the cloud account
                vo sb rsources se connect hongee.....ab computee plain databricks me b hota h in serverless architecture newly added
                cloud me hota h workspace cloud storage blob

                
                but in sreverless: compute and control same rhegaaa but isme u dont need cloud even, u just need resources as u will not use cloud compute, u will just use serverless compute
                data can be in cloud etc
                
                classic vs serverless: classic me machines,scaling,load, will be decided
                                       but serverless me automatically scale up/down by databricks
                
delta tables: bigger umbrella of open table format....delta lake hota h and iceberg bhi hota h
              delta lake is same name for delta table.....

              delta table ki btt krteee
              before the concept of lakehouse....parquet file p parquet table bnate the metadata ke lie
              but deltalake mee features laai acid, commits, rollbacks etc, 

              parquet file me hi rhega data but on top of this hoga delta log....heart as store infoabout transaction, schema on write
              delta log file me json filee hotii h

              automatically delta format me store hojaegaaa data file type will be of parquet...in parquet format, etc
              import krke .dbc filee open krrskte ho

              time travel, history, advantage hotaaa h

lakeflow connect --> so many sources hote h dataa ko laaana.....aws, postgres, kafka to ingest kse krogee using spark connectors
              eg jdbc connection postgres etc etc

              u can still use code but databricks ne lakeflow connect krdiaa....ki aap ingest krrskte ho
              now databricks nee connectors includee kiee hue h in sbmee......

              data ingestion me jaoo from data engineering

              sql me create connection, host,
              ingestion pipelinee bhi bnaa skte hoo aap isseee

              basically it is area which we use to ingest data in our databricks

              database connectors hote h humpe:
              ms sql server hota h to ek cheez to hoti hi h incremental loading
              so we have to take care of cdc manually.....

              previous data update b hoskta h or new data.....so i need fully updated dataaa
              bht manual and boilerplate code lgtaa h but with this i get change data capture

              if new data, existing data etcc

              so what if query based capture: light version of cdc...cdc me source and dba required hota h
              we pick a ct (change tracking col) :: we take foeg date col....so we handle appending based on new table....
              so this is like watermark and query based capturee
              
              so u get updated data when u run pipeline
              this is all aboutdatabase connectors


              now comes saas connectors: domain where data is coming from so many sources
              teams, outlook, sharepoint,etc 
              non technical ppl use data from theseee......now u dont need to worry
              
              file connectors: suppose data is sitting in s3, adls gen2 read from object storage
              using pyspark code is best way to fetch datafrom file connectors....
              pyspark me filtering, schema recommendation etc etc....

              dataingestion krni ho jsee to aap files add krte jaoge....if incremental load krna ho...databricks has managed approach with code....for eg copy into

databricks autoloader: rise of data, managers, leaders take data driven decsion fast me krnee h immediately refreshed
              aws s3 ad data h and fetch krna h as soon as possible so u will do spark streamiing: u have to maanged, idempotency, offsets, checkpoints

              spark struc streaming is not that managed...autoloader is managed spark structured streaming
              new file arrived...with schema evolution, idempotency etc etc 

              managed streaming platform mostly used with files
              pyspark or spark sql code see krr sktee hooo

ingest using aws s3: login to aws account... s3 account bnaoo create bucket.. folder bnake raw and upload data....
              this data resides in aws....so how dbks talked to each otherr
              create external location and credentials aisaa krskte ho catalog me jake .....when working aws automatically setup but azure mee manural krna hota h
              credential bnate ho (databricks connector)-> credential -> used to create loc -> to get data

              set up automatically.....bucket name me s3 ka name s3://

              role bhi bnalega.....in order to access u need to create rolee (iam p jake roles)
              ye sb manual way h and databricks will create automatically

              catalog me top right govern...or external location bnti dikhegiii apkoo
              so now u can read from that s3 location....

              df=spark.read.format('csv').format.option (header).load(s3location)

              it will read now that u have attached it with your databricks to read krlegaaa yee

streaming with autoloader:aws me jake folder bnayaa and stream....json file daali....
              we work with streaming as well....but when we perform stream we use read straem so we make checkpoint location as well to maintain ki kitne load krliee, kitne rehgye etc etcc
              output folder bnaooo stream_output   within this 2 folder checkpoint and data....one is for streaming data and one is checkpoint

              checkpoint loc: folder databricks autoloader manage kregaa....kch info maintain kregaaa called checkpoint location
              what is schemaLocation: when autoloader, it drags the schema somewhere
              checkpoint path:stream_output/checkpoint

              df=spark.readStream.format('cloudFiles').option('cloudFiles.format","json").option('cloudFiles.schemaLocation',f"{checkpoint_path}').option(cloudFiles.schemaEvolutionMode,'rescue').load('/stream ') also infer schemaa can do


              to write it: by table or location

              df.writeStream.format(;delta;).option("checkpointLocation", checkpointPath like f, ).trigger(once=True).start(s3/stream_output/data)

              now u can load and read...df=spark.read.format('delta').load(......stream_output/delta)
              again new data daal and again run script vo idempotency dikhaegiii

              files sbb checkpoints me available h to rocksdb me states stored h
              sources-0-rocksdb etc etc

              apnaaa acche se timing overall runnning krogee to brr brr check kregaa

dbutils: --> package of modules dbks ne bnae for u...helper functions/modules using code
             dbutils.fs is similar to os etc etc
             dbutils.job/ .widgets / .data esee bhott hotee h
             cloud folder me b dbutils.ls eseee krrsktaaa h tuuu......

             automated imported...so u dont need to import...

             dbutils.help()....pura domain btadegaaa

             dbutils.fs.help() aisaa krkee check krr skte ho

             dbutils.fs.ls(path of s3 daalskte ho)
              
             mylist=[i.path for i in dir] asiaa b krskte h humm

             .mkdirs ---> to make directory
             .cp --> to copy the contents from one to other, recurse=True
                     hence no need for ingestion things
            
             .widgets.....working with parameters when change the value at runtime
                          suppose last date k basis p increment krna h ki is tarikh k bdd data do so we need to enter into widgets
                          dbutils.widgets.text("last_load_date",'1900-01-01") --full load

                          box bnjaegaa so u can change but actual env me orchestrate me jobs me kaam aegaa aage bteagee

                          var=dbutils.widgets.get(last_load_date)
                          print(var) etc etc
             .secrets as well
             
medallion architecture: lakehouse architecture....me medallion arch ayaa strategy to build
                        journey.....

                        sources aws s3, sql, kafka etc.....store and represent in databricks powerbi, tableau, agents etccc

                        bronze --> as it is replica, own so that available on source side
                        silver --> data will be cleaned and dedup
                        gold --> available in final structure, dimension table etcc
                        it is basically journey of the dataaa....jitna bdhtaa jaegaa utna most reliable hogaa

                        notebook bnaiii......
                        oltp style data h and now we will ingest in bronze layer....

                        schema bnayaa bronze ka...u can just change format of dataa...csv se delta mee
                        .read.format(csv).option as header and inferSchema and load()

                        for i in dbutils.fs.ls(link): and then load upr code (i.path) and then write in delta format...mode and then save as Table

                        eseee remove krkee krkee we can create bronze schema
                        not by create table --

                        silver notebook:
                        to read spark.read.table('link')
                        and the results join kroo and then easier hojaegaaa
                        and then saveAsTable()

                        gold notebook: dim data modelling, aggregated view, kpis ec

                        analyse data....data aegaa and visualisation ayaa to

lakeflow jobs: medallian architecture complete krtaa h....data orchestration in databricks done by with
               jobs for orchestration....specific order

               earlier we were using data factory or airflow....but now seedhha khudse lakeflow jobss ajaeee

               how failing, going, alerts etcc

               home-> jobs and pipelines

               jobs...job p click rename, notebook bnayaa bronze....even schedule, job parameters, swap, timings... etcc
               complex dependency seekhni ho to build more and more jobs

lakeflow pipelines: declarative pipelines
               both are totally different......earlier called delta live tables....now called ldp
               databricks me open source sprak mee bhi daala.....udhr jaake bnjataa spark declarative pipelineee

               phlee hm imperative code krrte the....read/write/check etc....we got declarative approach (what you want without working on how)
               how your end table should look like... etc
               execution order as well, dependencies sb dkhtaa h

               scd likhte the 100 code, now u just write audto_cdc and even incremental ingestion koi logic ni likhnaaa
               in ai era, ldp even more popular coz ai ke tokens km legaa....less tokens '

               code:
               job and pipeline p jke make etl pipeline....both way sql or pyspark....phle notebook me likhte the now new interface
               by default root folder....works on yaml so khudse ni krrsktee
               3 dots--> move--> demo aisaa krrskte ho

               transformations folder mee krrskte ho....multiple language, segregate, sari files in transformation will be considered as components
               so sari files work on same ldp 

               ingest from s3,autoloader etc etc so bronze se hi lelo....

               from pyspark import pipelines as dp

               u create 3 things: materialised views (batch processing), streamingtables (streaming data),views

               @dp.materialized_view
               def ldp_bronze():
                    df=spark.read.table('')
                    return df --jo return kroge vo dataset bnjaegaaaa

                what is materialised view? it is holding query, but materialized will cache results in memory....only process new data...how works: if same data rhega to 0 new processed... etc
                they are often incremental....reprocess tradeoff dkhta h if chota data h to fullload hi krloo naa

                it will track source: how? now not visible 
                thse are maintaing checkpoints.....

                streaming table bhi bnaa skte h hum....

                again one materialized view 
                def ldp_silver():
                     df=spark.read.table('ldp_bronze') --read krskta h upr vala this is called dependency
                
                and same gold table....

                dry run bhi krlooo test kregaaa and check krlegaa...
                can also check pipeline graphh

                and then run pipeline....how many processed, worked etc

                differnce between jobs and pipelines?

                pipeline are mostly done for a specific task and parallel ldp hte h and then after than.....ek r ldp after completing all 3 and then
                3 more spark notebooks toh vo to jobs se hi hogaa hence jobs orchestrate pipelines as well

                so job me etl pipelinee bhi hojaegaa....
                pipelinee is small job for that particular taskk....

                job is for orchestration and pipeline is execution order for that task only
 
databricks asset bundles/ declarative automation bundles ---> useful package to deploy dbks modules,pipelines etc....inko deploy krna h to multiple platfroms qa or road...
                terrraform se bhi krrskte o....dbks simple bnadeta h
                bundle bnaega and then send to qa and production....

                how create? everything works behind yaml se...no curly brackets etc....configurations, hierarchy, key value etc
                so jobs piplines everything in ymal...so we create parent yaml file and then small small connecting yaml file
                package bnegaa out of itt and then bnegaa .bundle so yee jataa h

                workspace p jao and then folder notebook and then notebook me bnalenaa....cluster compute chahieeas we need terminal
                terminal mee jaoo


                databricks bundle init
                demo things bnaii....main thing is databricks.yaml file parent file

                resources me sample and etl files
                jobs me sample notebook hoti h....also need to import dependent files within bundlee

                yaml are just blueprint and main thing is py file...so this will be in workspace
                databricks cicd for bundlee

                jse hi .bundle bnayaa to qa p jaega to vo devops team p jaegaaaa
                
                databricks git folder: multple dblopers working so involve one version control to isolate and databricks connected to git
                home,workspace,create github folder and create repository etc

databricks sql --> sql warehouse....whatever we have done mainly data engineering task when powerbi, tools etc 
                powerbi se connect ya reporting tool we dont connect all purpose compute,, we ues otpimal compute
                sql warehouse

                stakeholders or u might need to look into that data

                sql area...
                integrated dashboards bhi popular bnegee

                sql warehouse...serverless bnaloo.... sql query p lejake krskte hooo....

                u can also have parameterised query where store_id = :param_store

                50 lines of query...ctes etc to ek query bnai and then parameters bnaa skte ho query ke...technical and non technical ke liee
                save kroge to queries me save hojaegaa

                and then alerts as well notify manager 

databricks genie: ai agent built by databricks, for, inside databricks
                agent perform tasks and workflows is agentic ai agent
                
                genie in cell.. inline code 
                or notebook as context right side
                like claude code sitting inside databricks

                whole space top right....whole btadegaaa

                schedule any chat etcc....

databricks visual prep: no code pipelines....mini mini pipelines
                not the replacement for overall dataaa
                data enginerring -> visual data prep / lakeflow designer

                new and canvas khulegaa local files daal skte ho connectors bhi h
                isime genie code h and yee khud change krdegaa built more and more transformation and steps etccc


databricks lakebasE: hottest topic...right now...postgres database managed by dbks, they hve used decoupled architecturee
                traditional pe wal and datafiles hote the...metadata and actual files

                earlier they were hardly connected in engine
                now they are decoupled..all in separate machines

                main thing: internally object stores page server convert krdega, parquet files taki parquet files bne and spark use krlee data lives in cloud storage....
                spark vs postgres koi b use kroooo internally

                via unity catalog, sync etc
                compute p jake lakebase...lakebase postgres....

                ltap : no replicas in files, lake transaction analytical processing
                       instead of maintaining separate analytical or operations table ....it creates one logical copy in open cloud object storage


*/