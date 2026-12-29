
/*
 
what is apache spark? : kind of group we knw daa bdh rha h big data, if we want to process data we need computation
                        phle tha sirf ek machine...handle ni krr paegaa files jb transition million me hojati h
                        so instead of one engine-- we have distributed computation
                        parallel machines
                        so it is big data framework

                        group pf machine - cluster, machine is called node

                        why not vertical? ram increase, storage increase etc
                        we have 2 approach-- monolithic and distributed (vertical vs horizontal)

                        monolithic: upgrade system vertical but isme limit hoti h + availability (if one machine fail to sab fail)
                        distributed: solves all issues, add system, horizontal, high availability

                        is apache spark only? apache spark vs map reduce
                        phle tha hadoop map reduce...before spark....
                        map reduce b same kaam krtaa tha.....but intermediate results (join) write krta tha into disk....so time jata tha to and fro time taking disk p likhne kaa
                        then spark aya and disk ko htaya ki process krege in ram, all intermediate results in ram

                        memory is faster than disk..so spark is 100x faster than map reduce

                        spark ke features: in memory computation, laxy evaluation, fault tolerant using rdds, partitioning, streaming and batch processing using same api hi bhaii bht ezz
                        
architecture of apache spark: on top of master slave architecture.....
                         technical terms: resource manager (master) --> resources in form of drivers and workers
                                          driver+workers is cluster (cluster of nodes)

                        directly work ni krrskte managers: driver is main team lead orchestrator ki trhh...driver see krega and distribute kregaa
                        driver understand code that u are working on

                        so u write spark code...application bnaii submit code kia to resource manager....info b degaa jo manager ko chahiee workers kitne chahie driver kitne chahie 1 driver of 10gb, 3 executers (workers) 20gb each
                        this is called spark sbubmit.....

                        resource manager p jaegi and first of all driver node bnaega.....then this driver node connected to rm then driver will take sheet from rm and pdhke btaega ki 3 workers chahiee
                        rm free hojaega workers allocate krke and worker se connect kregaa driver ko....distribute kregaaa work ko workers k beech
                        driver node is just orchestrating and working and checking if things are working......

                        who is master here?:  changes with picture...kbhi rm and kbhi driver -- it gets changed with state of clusters 
                        worker node is just a machine uske andrr we make executors that do work-- multiple krskte h but now we have only 1 executor....
                        driver hi to kehta h ki worker bnaoo...2 way communicaiton and return krdegeee

                        resource manager and cluster manager is same -- either own, kubernets,yarn,mesos etc bhtt hote h
                        spark context kya hota h?? jo driver program me hotaa h ---> so now it is called spark session

                        eaerlier multiple context hote the but now itne sare milke bolte h spark session
                        it is starting point to spark (connecting driver to cluster manager.....)


driver node in detail: one machine treated as driver....resource manager bnadeta h application master container install krdeta h in driver
                       actually responsible for orchestration......we knw we submit code in pyspark, but spark written in scala

                       pyspark main only there when u write code in pyspark....spark code has wrapper for java and that has wrapper for python
                       whatever pyspark code converted to py4j process se jvm main me convert hojaegaa.......

                       pyspark main is called pyspark driver and py4j process se jaega jvm main that is application driver

worker node: each worker node has jvm machine installed to do the work....executors dont need other than jvm coz code to driver hi dega....
             when u create user defined function.....maybe pyspark se na hora ho to executor install python interpretor....so that it can interpret
             recommend not to write udf---> more load pdega executor pee


code implementation:: databricks community edition....databricks most popular in bigdata
             how well they can tune and play with spark....helps to work with spark and overhead htadeta h
             spark cluster locally bnana pdta vrna but here databricks help u itna saraa community edition
             catalog is where we create folder.,,..settings p jake advanced and dbfs file browser on krdoww

             workspace p folder bnaoo and workspace catalog me bnadenaa.....
             notebook bnadegaa to run codee better ui to run and check

             first spark session to attach to cluster....code submit krna h to rm p jana chahieee....
             databricks power: where we create cluster and reuse itt

             compute p jake: create cluster 12.2 lts pay krte timee driver time ,worker size, no of workers
             
             rm in databricks create cluster with one driver and one worker....this is managed layer that batabricks provide
             connect krdoo it notebook

             spark session b bnane ki zrurt ni h, dbks khud bnadeta h session

             spark=SparkSession.builder.appName(" ") aisa kiaa krtee the phlee but noww we can simply print(spark)
             context store krte h --sql,hive etc

             from pyspark.sql import SparkSession
             then above code in spark=-----.appName()\
                                           .master("local[8]")\
                                           .getOrCreate()


lazy evaluation and action: spark is lazily evaluated...suppose u created file trnaformation krre, aggregatinng etc
             3 transfomration kriii aggregate kiaa.....filter, adding col and aggregation ni chleagaaa yaeeee coz of lazy evaluation
             spark will store all these in a plan more add krta jaegaaa

             it will only execute when u hit action...we dont immediately execute coz its not optimised spark smjhta h aapse better to before providing to executor and then plan bnake
             rearrange krdegaaa....performance bnane ke liee
             either merge krdega transformation

             the moment u hit action it does all transformation such as .show(), .count(), .display(), .collect()
             then it will execute and create spark jobs....that holds all transformations...beofre that no job will be created

             dataframe bnaayaa hmnee....from pyspark.sql.function import *, from pyspark.sql.types import *
             df code bnaegaa.....

             now u want to apply transformation.....df=df.filter(col('city')=='New York')
             when we do display(df) the it create job 

             jobs 3 create huiii

             spark has 2 different types of transformations
             suppose hme pta h it create plans....how to see query plans and dags

             2 transformation lgaii.....we applied 2 transformation but lazy evalution ne bnai fast

             df_new.explain() --> follow bottom to top approach....optimisations performance k liee and merge bhi krdega 2 into 1 

             dag rkhnaa ho to jobs and view p click krlenaa......
             jobs dkhni ho....description p gyaa

             in sql/df me dag mileagaaa directed acyclic graph
             spark creates flow for you...job ko pta h kya actually krnaa h
            
partitions: suppose data h dataframe me....we have 1 df..suppose we had 1 million records to distribute 1 dataframe to vo partition bnadeta h df me
            partition on top of data....distributed among executors.....
            u cant partition your data....u create logical partitions

            RDD is backbone of spark: resilient distributed dataset....these logic partitions are stored in rdd
            rdd is one of datatype in spark....partition bnaeee

            kind of list of logical paritions...that is distributed to dataframes etc etc
            rdd is collection of logical partitions......cluster reads from that partition only

            resilient coz fault toleraent they are immutable...now alg orr transformation krte ho to rdd1 and rdd2 bnadega....

            to agar rdd2 fail b hgya to dag se rdd1 se rdd2 dobara bnjaega....existing rdd me ni new rdd me change hota h kyukii...

            u write code in dataframe, that is optimised and then it is trasferred to rdd and then that info goes to executors
             
transformations and its types: narrow and wide transformations
            narrow: filter, select,
            suppose u have partitions jo data ne bnaeee on top of your data... kyuki inme refernce ni chahiee hota select and filter mee to narrow transformations

            both partitions are independent

            but in wide: group by kyuki sheet ki zrurt pdegii....hence we would need to shuffle data....
                         shuffle kregaa and transformation krkeee ek ek partition me daaldega.....so executor ko aggregate mee easyy hojaegaa

                         so narrow is one to one
                         and wide is one to many
                         and hence it create many partitions but default me 200 bnaaataa h....
            
            narrow transformations:
            from pyspark.sql.functions import *
            from pyspark.sql.types import *

            df bnayaa

            and then df=df.filter(col('city')='').....then u do display(df)
            df.explain().....normal thaa kchni lga

            again run df code
            df=df.groupBy('city').agg(max(col('age')))
            display(df)

            df.explain()
            read final plan...when exchange aaya means shuffle....aqe is later and u can see dag on ui as well.....
            200 partition ki jagah reduce krdegaa partition optimised plan


repartition vs coalesce :  suppose df me 2 partition hui and then 128mb default partition size....default block size
            suppose 200 mb data huaa to 128+rest 2 partition bneee but if we wanted 10 partition too

            if aisa krna h to shuffling kregee yaa ni ofcc bhaiiii kregee hi.....
            if increase partition krna ho to repartition useee krtee h

            decrease kra ho to coalesce.....will it require shuffling? no coz merge krnaa h kbhi kbaar krta h shuffling

            if 1 executor hota to 2 partition hote to eecutor coalesce krdetaaa.....
            but if 2 executor hote....to coalesce ksee krrskte ho without shuffling? 90% ni kregaaa

            df.rdd.getNumPartitions() --> 1 dikhaega as chota data

            df=df.repartition(3)

            df.explain() krkee plan dkhogeee naa to again usne purane vala transformation lgaya huaa h.....so everytime it creates new rdd

            to reduce partition df=df.coalesce(1)

            coalesce is good coz shuffling ni lgtii usme
            so overall repartition redistributes data across executors so sbko evenly data jaata h 
            but in coalesce as it does local merging so uneven data rehta h 

what are jobs,stages,tasks? suppose hmne action kia and then job create hotii h
            for spark.....nd then it has multiple stages and each stage has multiple tasks.....

            who will decide stages? filter,select,group by.....if transformation is not changing....jse hi wide aai to diff stageee bnjaegiiii
            within each stage we have multiple tasks.....tasks is associated with no of partitions....

            catalog me upload krdoo csv file ko...

            import pyspark functions and types
            csv ka df bnadoo....df=spark.read.format('csv')\
                                             .option("header",True)\
                                             .option("inferSchema",True)\
                                             .load("link")
            but u just read data and action ni kia....when u create df on top of file using .read so that is action

            we knw one action gives one job then why tehere are 2 jobs
            inferSchema....bhi krtaaa h

            stage kse bnegii isme? 1 job always has 1 stage and 1 task atleast


            now u do transformation
            df=df.filter(col('product_name')=='Sneakers')

            df=df.select('order_id',' ')

            df=df.groupBy("product_name").agg(count(col('order_id')))

            so for job 3, we will have 2 stage and 1st stage me 1 task and then u will have in next 200 partitions

            aqe disable krdoww...

            then display(df)....krdiaaa baaki skip hi krdi so no loadd

            then we changed thee transformation type.....so we changed state
            write exchange writing the data to the stage....
            and read exchange in another stage

            shuffle writes and shuffle reads...shuffle writes is 71bytes
            shufflw write: data written to local disk by map task before network transfer
            shuffle read: data fetched over network by reducer
            group by kia jo data p sneakers p hi krra h hence partition bnege 1 how many tasks 1

            skip me no of tasks were 199 tasks were empty so skipped hgyee vo

joins in spark: suppose df h apke pss 450 mb h 4 partition h to executor 2 h to distribute hoge
            logical partition bnae.....executor has partition
            each has 4 cores (parallel processing) if 4 cores to 4 parallel taskss.....

            2 partition h to 2 coree

            now suppose df2 aya and we need to apply join 4 partition....isme suppose

            ab yee baaki 2 cores me chlagya maanlo.....

            as we know join is a wide trans....200 partitionss
            now we do join: 

            8 partitions are there will be reshuffled into 200 partitions...aisa kyu kyukii df1 ka 5 maybe in first executor and df2 ka 5 maybe in second executor so how will u joinn henaaa
            hencee we need to shuffle.....id 1 %200 reaches to 1 partition....hash bnaega and then mode....

            thats how it will populate same joining key on same partition
            so till here we have state called shuffled state....this step is common in almost all

            2 types: shuffle sort merge join, shuffle hash join
            so rather than checking all dataa.....it first sorts dataaa from df green and df pink and sort hojaegaaa
            this is default join

            what is shuffle hash join
            suppose df pink is hash value....1,1,1,201201,2001,2001 etc
            we knw df green is smaller df...so it creates hash table out of that and then lookup tbale bnjaegaa......

            make sure small enough table ho to be fit into memory.....same thing will be happen in all partitions

            broadcast join:  std table h df pink ne partition bnaee....if second df is very small just of 5 mb....
            small dim table....1 partition hi hogaa bsss
            so instead of shuffling, it sends the replica of the small table and all partition khush hojateee h

            so driver broadcasts the table to all executor....sooo memory me fit honaa chahieee

            code implementation:

            df_join=df1.join(df2,df1['id']==df2['id'],'left')

            display(df_join) --> isme huaa shuffle sort merge join

            to broadcast join: df_join=df1.join(broadcast(df2),df1['id']==df2['id'],'left')

            advantage: so no shuffling, no 200 partitions

spark sql engine/catalyser: suppose aapne spark code likha...that plan is called unresolved logical plan.....
            catalog has all things db,tables,registered to catalog aataaa h....catalog means all are metadataa

            so it verifies ki catalog h naaa exist krtaa h naa
            error hota h to analysis exception ajata h

            code converted to resolved logical plan 
            that converted to optimised logical plan .....eg ki filter bdd me lgaree ho but use pta h filter phle hi lgalo taki cost km pdee hence it converts plan into optimised plan

            then that optimised logical plan converts to physical plan....
            to detailed join me which typ of join...all joins legaa all physical plans bnaegaa and then cost model check krta h konsa best h 
            vo best physical plan goes to executor to be executed

            so thats how spark optimises

driver memory mgmt: driver is heart of whole framework we know....
            driver memory 2 components: jvm heap memory and overhead memory

            jvm tasks: dag,metadata, broadcast variables, task scheduling info,metadata me rdd lineage and stage plans
            overhead memory: non jvm tasks for shared libraries, jvm threads, native code etc

            when u request driver memory: spark.driver.memory.....10gb heap maanoge to 10% memory overhead p jeagaaa
            so in total 11 gb aegaaa until and unless specifically hi ara ho

            1gb maangoge to 384 mb milega....cehcks which one is higher min is 384
            overhead me object bnana and all

            driver out of memory: bht reasons hote h....driver heap memory will broadcast data to if data zyada hua table ka 
                                                        when u do df.collect

                                                        if u do display/show to data jata h driver pe....ay partition legaa and dedgaaa
                                                        df.collect() means u collect all data into list.....all partition to driver
                                                        sol: collect only when small data.....yaa fir memory bdhaoooo


executor memory mgmt: 4 parts: jvm heap, offheap memory bydefault 0,not managed by jvm, overhead to you
                              , overhead memory (10% that u req), pyspark (default 0)

                              jvm heap memory: suppose u req 10gb memory from heap

                              spark.executor.memory=10gb so u will get additionally 10% of overhead

                              driver me zyada expand ni krna hota as simple orches work
                              but isme expand krte h

                              in jvm heap 10gb: reserved memory 300mb: fixed amount to spark engine non nego
                                                spark memory pool: 60% of rem (total-300) to tune spark.memory.fraction
                                                user memory which is 40% :: remaining memory used for udfs

                              so all trans,cached all in spark memory pool : storage memory is 50% : used for caching,long term memory
                                                                             executor memory is 50% : used for transformations short term memory etc
                                                                             u can do spark.memoy.storageFraction to tuneee

                                                                             boundary can do up and down....now u knww cache or chahie....line thoda or shift hojaegiii rm dkhta rhegaa even if u tunee


unified mmory management: spark pool memory executor memory + storage memory
                          both 50-50 divider is flexible, can go up and down
                          
                          in transformation if quota upr...to it occupies cache space
                          scenario 2: now execution needs for space but cache ne lee rkhi h so vo ise htaegaa so it will do by lru....it will evist least used
                          executor memory has higher authority
                          now storage memory full and free to borrow krlegaaa
                          if space naa ho to....lru method me hogaaa

                          storage memory cant evict executor memory so it will evict cached data..

executor out of memory: suppose df has millions of rows...executor is processing if 1 executor...disk h 
                          executor memory that processes data 1gb ki h tooo...

                          group by lgayaa to partition ajaegaa but if one category is skewed to partition ek p load aegaa.....
                          if normal hota to process krlegaaa 300mb*3....

                          cores to h but storage ni h to executor does data spill
                          data has spilled to disk....

                          so data spill krkeee if u have to write u can write tht from the diskk

                          either u have to shift whole partition to disk yaa firrr ni...u cant spilll part of partition

                          if executor can spill the data to the disk then why throw error?
                          means if data is skewed...800mb alone araa h

                          now if partition size is of 1.5 gbs so data skewd gya and ek col gyaa 1.5 to stay ni krr paegaa and jaegaa so u can spill
                          spill to krdiaa but process to kiaa hi niiii..

                          si isi vjhse error ata h
                          so either expand memoryy or focus on eliminating skewness
                          so salting is approach to eliminate skewness

salting in data skewness: fully skewed dataaa ayaa...col new bnaoo salt random value but right size of salt
                           if 4 mini partition krni ho....salt size=4 krdooo [0,1,2,3]
                           so random assign krdegaa so group by on 2 cols....main and salt
                           
                           so data bat jaegaaa if needs more space
 
caching and persistent memory: we had storage memory right? 
                           caching kyu chahie? df1=read(), df2=df1.filter(), df3=df2.groupby

                           to df1 kia and dag bnaega....so isko eliminate krega and df2 bnaegaa but df1 to eliminate hoga and then dobara df1 bnaega and then df2 bnaega
                           so df3 bnane k lie recompute krega other 2

                           suppose aap brr brr df1 use krre ho so simple storee krlo naa...brr br recompute ni krna pdegaaa....and u can work on itt

                           display(df1) 
                           then df1=df1.withColumn('nflag',lit('Yes'))

                           df2 bnayegee with ref to df1.filter(col('id')==1)

                           df2.explain()....phle read kia, filter kia, projected
                           df1 to eliminate hgyaa thaa hence yee create and recomputee krta h based on dag

                           df1.cache() to plan change hojaegaaaa isseeee
                           u shdnot cache bigger dataframe...ui me storage jaaskte hooo

                           persist me hota h size in memory and size on disk isse clear hojaegaaa
                           flexibility dedetaa h where u need to store dataaa

                           caching is wrapper and special use for persist.....
                           when persist...if memory not enough to spill krdega on disk as well

                           stoage levels hote h bhtt: memory_and_disk ---> df.cache try storing in memory if not enough then disk
                                                      memory_only....ram me hota h as deserialised...if not enough, recompute partitions
                                                      disk_only....store to disk, slower
                                                      memory_only_2 ...2x replicated for fault tol
                                                      off_heap.....to cache dataa..u have to enable and maintain,,,experimental

                           code: df.persist(StorageLevel.MEMORY_ONLY)
                           to uncache u do df1.unpersist()

edge node: we imaginging we were directly communicating talk to cluster manager,
           client side and cluster side hoti h...instead of directly talking to rm u talk to edge node (virtual machine) jisme access h rm
           2 modes birth: client mode and cluster mode.....deploy app in client mode.....

           so when u deploy code in edge node and then it install driver in client side and worker in cluster side that is called client mode
           driver node is client

           in cluster mode....driver apka cluster mee hi bnegaa one of the machines

           diff: adv when client mode, off krdia to kch ni chlegaaa...this client mode works in development env so u can see logs, work etc
                 but in prod, network latency ni chahiee to quick chahieeeee

partition pruning: executor will be writing data to repo...in delta lake whatever so we dont write in one folder
           so we create partitions.....we create folders independent based on col
           u can vse bhi but this is optimisations to query krne me help krtaa h....

           ek me hi hota to saraa dataa letaa but isme alr sorted hi h to data process km hojataaa h
           so this process is called partition pruning

           df.write \
              .mode("overwrite")\
              .partitionBy("department")\
              .parquet(output_path)

            to data usi way me ajataaa h

            df=spark.read.format("parquet")\
                         .load(output_path)

            so isimeee filter lgasktee ho....
            if new_data me filter krogee to all data filter kregaaaa

            bina partition k jo partition bnte h that are based on cores and those are in memory partition
            and jo hum bnare h those partitions are on disk....

            if i do df=spark.read.format("")
                                 .load(path)
                                 .filter(col(dept)=='hr') tbb jaake prunaa hoga aapka data bhaijiii


dynamic partition pruning: one step ahead if partition and filter to selective partition, even if u dont apply filter u will still get optimised
            df1 big table partitioned on department, df2 is small and no partition and if u apply join
            how long will it take if each dept is 1gb data....

            we aplyinf filter for df2 and df2 me hr ka data hi ara h....now df1 pura scan krega right but even if u dont apply filter
            it still prunes only hr part....

            so scanning in df2, filter for hr .....now df1 p jaegaa and before applying file scan and broadcast exchange krega and dynamic filter ajaega...

            to apply make sure filter condition based on partitioning col....
            have to include in joining col as well

            showing: df.join(df_withoutpart, df['department']==df_withoutpart['department'] & (joining key))\
            

adaptive query execution (aqe): game changer h yeee advancement in optimisation
            dynamically coalesce partition : when wide transf..everytime 200 hora tha but zrurt ni h...simply coalesce krdee to just 10 depeds on size
            more task hoga, more garbage cycle tec etc

            stress kyu bnana h zyadaa simply coalesce...
            5 dept data p group by kroge to 195 empty, 5 partitions but aqe bhaiyaa hmaree
            coalesce krte rhegee and then it will be easier to group and even distribute krdegaaa if ek dept me 1000 h to baaki ko add krte krte even bnadegaaaa


            another feature of aqe:
            join kiaa aapne...optimise join strategy during runtime
            query plan me bhi false rehta h phlee vo aagee final bnta h...

            runtime p query stats dkhtaa h
            df1 and df2 big df h so we will use shuffle sort merge join
            acc to transformations and runtime me suppose df2 small hgya to update query plan automatically...broadcast join krdegaa

            aqe shuffle read krdegaaa exhcnage me 200 bnta h in dag but then it changes and work


            3 major features: 
            dynamically optimise -- skewdata p change krdegaaa so yesss kch ruless hotee h

            so this is overall game changerr....
            phle sb manually hotaa thaaa
*/