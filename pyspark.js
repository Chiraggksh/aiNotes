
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
                            date_format---> date_format('colname','dd-MM-yyyy') converts into string 

                            unix_timestamp(time/date)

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
                       

extra concepts:

calculate all null values per column in single command
orders_df.select([sum(when((col(c).isNull()),1).otherwise(0)).alias(c) for c in orders_df.columns]).display()

tofill null values based on diff columns:
orders_df.fillna({
    'orders':'0',
    'status':"unknown"
}).display()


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

                            actual implementation to show :: df ko write kro to volume using partition-> read kro volume me-> koi query lgaoo

                            #partition scanning optimisation

df=spark.read.format('csv')\
             .option('inferSchema','True')\
             .option('header','True')\
             .load('/Volumes/workspace/pyspark_practice/spark_vol/databricks_pyspark_practice_sales.csv')

df.display()

df.write.format('parquet').mode('overwrite').partitionBy('state').save('/Volumes/workspace/pyspark_practice/spark_vol')

df=spark.read.format('parquet').load('/Volumes/workspace/pyspark_practice/spark_vol')

df.display()

df.filter(col('city')=='Delhi').display()

df.filter(col('city')=='Delhi').explain('formatted')

joins optimizations ---> fact table h 1gb and dim hogi 1mb ki....8 parititon bnegi as of 128mb rule and dusri me 1 mb....
                         join kroge to 200 partition bnaegaa....

                         shufle krega nd partitions p bhjega but under some conditions u can avoid shuffling

                         1) one of those tables shd be very very very small around 5-10mb...easily broadcasted through driver node, stored easily in executor memory
                           so now jo 8 partition jo h data kaa vo 1 partition jo h vo ek executor me jaega...and then so now 

                           driver node broadcast krdegaaa to all the executors me b storage honi chahiee


                           practically perform:

                           aqe off kro, dataframe bnao 2 

                           join lgaoo normal to sort merge lgaegaa....
                           sppark removes nulls....

                           sql hints: sql mee ksee krr skte hoo
                           normal tempview bnaooo and sql me select * /*broadcast (c)--* / just after your work advice 
                           sql hints just provide advice not a guarantee

caching and persistence ---> spark pool memory and storage and executor memory hotii h
                           brr brr recalculate krta h using that dag....
                           long term memory is storage area that is caching....
                           
                           instead of recalculating it will read data from there
                           persistence is everything

                           df.persist(storageLevel.DISK_AND_MEMORY)=df.cache()
                           -----------------------.DISK_ONLY
                           ------------------------.MEMORY_ONLY

                           phle read krlooo csv ko ---3 transformations lgaiii and then cache()

                           df.unpersist()

dynamic resource allocation ---> now khudse hojataaa h....spark-submit command jo hoti h
                           resrouce manager se mangree ho resource....if  u use static res allocation ye sbko lock hojaegeee jb tk aap ni krrskte
                           even if aap use ni krre ho.....

                           alg bnda hota h

                           best sol where u dont need to lock: jitna chahiee utnaa
                           now dynamic suppose u need 10 executor (dynamic) means no locked

                           if those are not used after 60sec htt jaegee....minExecutor=2 aap krre ho ki itna to rehna hi chahieee
                           even after idle state 2 exec kregeee if more then demand moree but not more than 10

                           spark pool ata h dbrks me: min and max executors

adaptive query execution ---> spark hero - more optimisation techniques....
                           60-70 percent of aqe....
                           adaptive query execution

                           1) dynamically coalesce --> wide trans lgaoge to 200 rhega, to khudse merge krta rhega based on query stats automaticaly coalesce
                           2) dynamically optimise join strategy --> suppose join krte kret runtime dobara logical and physical plan check kregaa khud change
                           3) optimise skewness --> skew me driver out of memory....it can be overcome by aqe verify krega and then rules krke break krdegaaa into partitios

                           code experiment:
                           hum aqe off krkee wide transform lgageee and then 200 partitions bnegee

                           df bnaee and then groupby kiaa dag me aqe shuffleread aegaa....
                           200 partition replaced to 1 partition

                           total 200 bnaegaaa......and then aqe remove krega empty partitions and then 5 partition jisme actual data h usme coalesce krdegaaaa

                           optimise joins: suppose during runtime size kam hojataaa h to vo khud optimise krdegaa...

                           3rd later

dynamic partition pruning ---> advanced version of partition pruning....
                           suppose u aaply jin with other table that is not partition

                           df1 is partitioned df1.filter().join() etc etc

                           but if u apply filter on df2...and aapko lgra hoga ki df1 me sara pdhegaa....if u filter on df2 and usme sirf ek key hi ari h
                           join krogee if df1 k sath to spark pura ni pdhegaa.....to filter pss krdetaa h ....broadcast krdetaaa h on runtime
                           this is called dynamic partition pruning

                           so we can use filter of other table

                           code:
                           off aqe,dpp and broadcast join

                           1 hi table ka partition and partiton 2 bnaadoww.....
                           read krkeee join kiaa.... filtering logic should be on partition value 
       
broadcast variable ---> suppose variable h in udf....list h ya dictionary h kch bhi h so u apply mapping
                        pass this dictionary to all.....so u broadcast it to all executors taki normal mapping krleeee
                        
                        var bnao, broadcast , get and return etccc

                        product_dict={}

                        broad_vr=spark.sparkContext.broadcast(product_dict)
                        df.display

                        broadvr.value se return krdegaaaaa
                        broadvr.value.get('1001')

                        def myudf(x): return broadvr.get(x)

                        and then sorted

                        so main thing is ise brr br executor ki memory p ni bhjna pdrhaa,
                        it has already broadcasted it to hrr ek col p rhegaa ayeee

oom -> driver out of memory --->  suppose table h now.... 80% jaegaa ek categoryy p if kisi b executor p jaegaa and if uski execution memory hi kamm h 
                        too ghabraajaegaa....
                        
                        hence driver out of memory comes

                        hence we add a salt col in that....
                        concat kregeee on user_id and salt random and then partition based on new col
                        unofficially break krte h partitionss

                        code:
                        df me salt col bnaooo.....
                        
                        df.withColumn('salt_column', floor(rand()*3)) 

                        with....concat(col('userid'),lit('-'),col(col2))

                        and then apply groupby...so now a0,a1,b2,c2 etc.....
                        so group by on wholee data like thiss


delta lake optimisation ---> open file table ...disk level p hotii h yeee
                        optimize and zordering

                        delta format me write kia data..... and 4 partition h
                        small file problems h brr brr query p overhead aegaa....optimize will coalesce files on top of theseee
                        
                        zordering: cherry on cake
                        custid p kraa....1,4,3 and 2,6,0 on other partition
                        so it will sort in one partition and on whole partition 

                        within and overall partition

                        suppose custid>4 toooo vo btadetaaa h ki konse partition me aegaa
                        how? col statistics feature cal first 36 cols.....min0 max3 h to common sense 4 nikaal degaaa
                        perform data skipping

                        create table ()using delta location ' '
                        insert krtee jaogee to delta brr brr files bnaegaaaaa
                        
                        sooo u can do
                        OPTIMIZE delta.`--location--            ZORDER BY (ID)

                        this is all open table format

*/

/* important rfr question


Let's solve all 3 questions using PySpark DataFrames, assuming you have two DataFrames:

attendance_df: Employee ID, login time, logout time.

employee_df: Employee ID, name, age, etc.

We'll join them using id.

1. Sample data
Attendance DataFrame

id

login_time

logout_time

101

09:30

19:45

102

10:30

20:00

103

09:00

17:00

104

11:00

21:30

Employee DataFrame

id

name

age

101

Rahul

25

102

Amit

28

103

Priya

24

104

Neha

30

First, join both DataFrames and calculate working hours.

from pyspark.sql.functions import *
from pyspark.sql.window import Window

df = attendance_df.join(employee_df, on="id", how="inner")

df = df.withColumn(
    "working_hours",
    (unix_timestamp("logout_time") - unix_timestamp("login_time")) / 3600
)

For this example, assume login and logout are timestamp columns. If they are strings, convert them to timestamps first:

df = df.withColumn("login_time", to_timestamp("login_time")) \
       .withColumn("logout_time", to_timestamp("logout_time"))

Question 1: How many employees are late today if office hours are 10 hours?
Assumption: Employees must complete 10 working hours. Anyone completing less than 10 hours is considered late/short-hours.

today_df = df.filter(to_date("login_time") == current_date())

late_df = today_df.filter(col("working_hours") < 10)

late_df.show()

Count:

late_df.count()

If you want the employee names:

late_df.select("id", "name", "working_hours").show()

Question 2: How many times was each employee late in the last 7 days?
We calculate working hours for each attendance record and count days where working hours were less than 10.

last_7_days = df.filter(
    (to_date("login_time") >= date_sub(current_date(), 6)) &
    (to_date("login_time") <= current_date())
)

Now group by employee:

late_count = last_7_days.filter(
    col("working_hours") < 10
).groupBy("id", "name").agg(
    count("*").alias("late_days")
)

late_count.show()

Example output:

id

name

late_days

101

Rahul

2

102

Amit

4

103

Priya

1

Question 3: Total employees who worked less than 9 hours in the last 7 days?
There are two possible interpretations:

Interpretation A: Employees who worked less than 9 hours on at least one day.

employees_less_9 = last_7_days.filter(
    col("working_hours") < 9
).select("id").distinct()

employees_less_9.count()

Interpretation B: Employees whose average daily working hours were less than 9 hours over the last 7 days.

avg_hours = last_7_days.groupBy("id", "name").agg(
    avg("working_hours").alias("avg_working_hours")
)

result = avg_hours.filter(
    col("avg_working_hours") < 9
)

result.show()

result.count()

Important interview points
Function

Purpose

unix_timestamp()

Converts timestamps into seconds

to_timestamp()

Converts strings into timestamps

to_date()

Extracts date from timestamp

current_date()

Gets today's date

date_sub()

Subtracts days from a date

groupBy()

Groups employees

agg()

Performs aggregation

countDistinct()

Counts unique employees

avg()

Calculates average working hours

One important clarification: Your question says "late" but gives a 10-hour working-hours condition. Technically, that means insufficient working hours, not late arrival. If late means arriving after 10 AM, the condition should instead be:

col("login_time") > to_timestamp(
    concat(to_date("login_time"), lit(" 10:00:00"))
)

This distinction is worth mentioning in your interview.


*/