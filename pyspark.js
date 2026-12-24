
/*
   
basic intro:
what is spark, spark architecture,  
benefits of spark: in memory, lazy evaluation, fault tolerant, partitioning,

lazy evaluation, hierarchial structure of job,stage and tasks
apis in spark: python, scala, sql, r

data bricks:
catalog: storing and uploading data
workflows: orchestrate notebooks...build connection
compute: creating clusters

data ko catalog me dalke, notebook me ajaooo

reading the data: (learn the new way as described)

markdown %md
         ### Data reading

 df=spark.read.format('csv')
           .option('inferSchema',True)
           .option('header',True)
           .load('url')

if u dont know url so u check dbutils.fs.ls('/FileStore/)

df.show() but for good output u can see df.display()

json reading data: same format, option inferSchema, \ .option header vala... 
                   .option('multiLine;,False)
                   .load()

 
SCHEMA- DDL and StructType() ---> to additionally define schema in dataframe
        first check df.printSchema()

        to change double to string so do
        my_ddl_schema='''
                        Item_identifier String,
                        ese ese sbhiii cols likhlooo

                      '''
        again read
        df==spark.read.format('csv').schema(my_ddl_schema).option('header',True).load()

        second method: StructType() Schema

        from pyspark.sql.types import *
        from pyspark.sql.functions import *

        my_schema=StructType([
        StructField('Item_Identifier', StringType(),True)]
        and same for all cols
        )

        df=spark.read.format().schema(my_schema).option('header',True).load()

beginner pyspark transformations: 
        select ---> df.select('col1','col2')
                    df.select(col('col1name')) --aggregation me use hote h

        alias --->  df.select(col('col1name').alias('newname')) --> ye col wrapper p hi chlegaaa

        filter/where ---> df.filter(col('Item')=='regular')
                          iif both condition: df.filter((col('name1')==' ') & (col('name2')==' ' )
                          
                          .isNull() and .isin() function same like isnull and in
                          df.filter((col('1').isNull()) & (col('2').isin('Tier1','Tier2')))

        withColumnRenamed  ---> alias me sirf change krte the but isme ddl level p change
                           df.withColumnRenamed('prevname','newname')

        withColumn ----> to create/modify column
                         df=df.withColumn('flag',lit('new'))

                         to make col as multiply: df.withColumn('name',col('unit')*col('price'))

                         to modify col existing:
                         df.withColumn('prevname',regexp_replace(col(name),'Regular','Reg')) \
                           .withColumn-------------same above-------if more updations

        TypeCasting ----> df=df.withColumn('name',col(name).cast(StringType()))

        sort/orderby ---> df.sort(col('name').desc()/.asc())
                          multiple cols ---> df.sort(['name1','name2'],ascending=[0,0])
        
        limit ---> df.limit(10).display()

        drop----> to eliminate col from dataframe, drop multiple cols
                  df.drop(col('name'))
                  df.drop('name1','name2')


        all sample commands in one:
        df.select(col("order_id"),col("order_line_id")).display();

        df.select(col('order_date').alias('my_date')).display();

        df.filter((col("customer_id")=="C0143") & (col('country')=="India") & (col("city").isin("Gurugram","Mumbai"))).display()
        aa
        df.withColumnRenamed("country","Desh").display()

        df.withColumn("city",regexp_replace(col('city'),"Gurugram","Gudgaon")).display()

        df.withColumn("is_fake",lit('False')).display()

        df.select(col("unit_price").cast(StringType())).display()

        df.select(col("unit_price")).sort(col("unit_price").asc()).limit(10).display()

        df.sort(["unit_price","order_date"],ascending=[0,1]).display()

        df.drop(col("order_date"),col("is_returned")).display()




intermediate pyspark transformations:
        to drop duplicates ---> for whole row, or just one col,
                               df.dropDuplicates() --> for whole col
                               for one coll ---> df.drop_duplicates(subset=['col1'])
                               df.distinct().display() ---> another methodd
                               
        union and unionbyname ---> df1.union(df2).display()
                                union doesnt know how to compare orders....koi ordering ni hotii in sbkiii

                                u can erase this mess with comparing with column names
                                df1.unionByName(df2).display()

        string functions in pyspark ---> df.select(initcap('colname')).display()
                                         similarly lower and upper functions

        date functions ---> current_date(), date_add(), date_sub()
                            new col of current date....df.withColumn('new',current_date())
                            date_add('colname',7)
                            date_sub('colname',7) or add -7
                            datediff--> to check intervals bw date cols.... datediff(endDate,startDate)
                            date_format---> date_format('colname','dd-MM-yyyy')

        handle nulls ---> dropping nulls, filling nulls
                          df.dropna('all') if any means where there is null that record dropped, if all means all cols shd be null then only dropped
                          df.dropna('any')
                          
                          df.dropna(subset=["order_type"]).display()
                          
                          filling nulls: replacing all nulls or replacing just one col

                          df.fillna('NotAvailable')
                          df.fillna('NotAvailable',subset=["","" etcc])

        split and indexing ---> storing as list and then using indexing
                          df.withColumn("colname",split("colname",' '))
                          indexing ke liee just do [0] thats ittt itna hi krnaa h

        explode ---> array h to explode krna h in 2 rows....
                     df.withColumn('name',explode('name')).display()

        array_contains ---> aligned with split, work on array cols with this
                     df.withColumn("type1flag",array_contains(colname,what u looking for)) always returns in true/false

        group_by ---> df.groupBy(col('name')).agg(sum('item_mrp')).display()
                      2 cols p group by ---> df.groupBy('col1','col2').agg(sum('Item_mrp).alias("total_mrp"))

                      apply both agg in one:
                      df.groupBy('nae1','name2').agg(sum("col1"),avg("col")).display()

coding practice;
#Intermediate pyspark functions

df.drop_duplicates().display()

df.drop_duplicates(subset=["order_date"]).display()

df.select(lower(col('city'))).limit(10).display()

df.dropna('any').display()

df.select(col("city")).limit(10).fillna('Unknown',subset=['city']).display()

df.select(split('product_name',' ')[0]).display()

df.select(col("customer_id"),explode(split('product_name',' '))).limit(10).display()

df.withColumn("new_col",array_contains(split('product_name',' '),'HD')).limit(10).display()

df.groupBy(col('state'),col('city')).agg(count("customer_id"),sum("unit_price")).dropna(subset=['city']).display()


advanced pyspark transformations :

        collect_list ---> isme same group by me aggreagate krkee we will work on strings list....
                          df.groupBy().agg(collect_list('book'))

        pivot ---> df.groupBy('item_type).pivot('col2').agg(avg)

        when-otherwise ---> df.withColumn(' ',when(col()==' ','Non-Veg )).otherwise('veg')
                            
                            scenario 2: nested conditions
                            df.withColumn('', when((col(''))==' ') & col((another condition))'veg inexpensive')\
                                              .when(----condition----)
                                              .otherwise('non_veg')

        
        joins in pyspark: df.join(df2,df1["dept_id"]==df2["dept_id"],how='inner')
                          similarly left, right
                          anti join --> 'anti'

        window functions:
                         from pyspark.sql.window import window
                         
                         df.withColumn('rowCol',row_number().over(Window.orderBy(col))).display()
                         ---------same---------, rank().over(Window.orderBy---------------------)
                         .withColumn-----denserank().over()

                         cumulative sum 
                         using sum,over and frameClause
                         
                         df.withColumn('cumsum',sum('mrp').over(Window.orderBy().rowsBetween(Window.unboundedPreceding,Window.currentRow)))

 

user defined functions ----> why not use udfs? executor hota h jvm to udf jo ki python me hota h usme python interpretor aajata h
                         time bht jaata h, interpretor phle python me kregaaa and then change

                         def my_func(x):
                             return x*x
                         
                        to convert into pyspark udfs: my_udf=udf(my_func) now u can use itt
                        df.withColumn('col1',my_udf())

data writing ----> we know we read the data, transform the data and then write the data.....
                   we were doing everything to serve dataa acche se....

                   u write in azure write data in datalake....
                   
                   csv format ---> df.write.format('csv')\
                                           .save('location')
                   data writing mode is imp but:

                   append --> if dont want to loose data
                              if folder link then if file exists then appended file
                   overwrite --> if file exist krti h usi folder mee to purani del hojaegii..same file me del krke overwrite krdegiii
                   error --> if file exists in that so check and if exists then gives error
                   ignore --> if file exists, no write nothing just ignores it 

                   df.write.format('csv')\
                           .mode('append')\
                           .save(link)

                           other way is 
                           .option('path',link)
                           .save

                  saving data in parquet: format('parquet')
                  why paruqt: more used in read me, easy compression, more better working, 

                  another more format: delta format....ye over parquet in normal metadata gets stored in footer, but in deltalake metadata stores in transaction log which holds all metadata

                  if we want to create table but dont want to write data... then how
                  .saveAsTable('my_table')

managed vs external tables: managed me when u create table on top of it, on top of datafram....table is acually storing data 
                  but data was stored to storage location, managed location

                  data managed by data bricks,

                  but in external: data will be stored in our own location: delete,update etc to vo drop krdega schema not the actual daata...
                  it is managed by us
                  location me cloud,aws vgraa detaaa h

spark sql: if u are familiar with sql: jitna aapne pyspark se kia vo aap sql se bhi krrskte ho
                  no performance issue in that....
                  dataframe ko object me bnaoo tbhi aap sql query lgaskte ho

                  all views will be eliminated when session ends...

                  df.createTempView('my_view')

                  how we can convert the data into dataframe? taki write krr pae...
                  df_sql=spark.sql(query)

                  then df_sql is the dataframe,,,, 
                       


*/

/* pyspark optimisations

spark.conf.set() to change in spark session
 
scanning optimizations ---> data analyst jb query krega to everytime puri file scan krega...all the files partition kregaa
                            hence there is need partition pruning
                            
                            turn off aqe: spark.conf.set("spark.sql.adaptive.enables","false")

                            df=spark.read se read krloo csv filee

                            even if u have one file....spark automatically creates partition on top of it....deafult 128 mb rkhta h
                            coz blocks ka size bhi 128mb hota h in clouds.....
                            all data condensed to partitions

                            df.rdd.getNumPartitions()

                            can check by setting default partition size: sparkconfset("spark.sql.files.maxPartitionBytes",131072)
                            else 134217728

                            df=df.repartition(10)
                            where one file converted to logical partitions

                            partitions kyu krrre h? taki parallelism aapaeee

                            to cehck df.withColumn("col1",spark_partition_id()).display()

                            when u write how many partition would be there? same write kiaa and then
                            now if dataanalyst pdhta h yeee

                            with df=spark.read.format('parquet').load()
                            so it will read 10 files
                            ui me dag me scanned parquet dkhskte hoooo

                            means we need to write on basis of good partition to eseee aap data ko optimise krte ho coz ese to yee bhtt zyaada sari files pdhegaa

                            df.write.format('parquet').mode('append').partitionBy('outlet_locatoin').option(path...).save()

                            this is called scanning optimisationss bhaiiijiii

                            if u rerunn but it will not read it will only read one if u filter for one column
                            datecolumns are best columnn usse best hojataa h

                            apply pruning on first sizee onlyyy.......

joins optimizations ---> fact table h 1gb and dim hogi 1mb ki....8 parititon bnegi and dusri me 1 mb....
                         join kroge to 200 partition bnaegaa....

                         shufle krega nd partitions p bhjega but under some conditions u can avoid shuffling

                         1) one of those tables shd be very very very small around 5-10mb...easily broadcasted through driver node, stored easily in executor memory
                           so now jo 8 partition jo h data kaa vo 1 partition jo h vo ek executor me jaega...and then so now 

                           driver node broadcast krdegaaa to all the executors

                           practically perform:

*/