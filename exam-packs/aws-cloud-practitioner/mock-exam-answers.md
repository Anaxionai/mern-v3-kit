# Mock exam answers: AWS Certified Cloud Practitioner (CLF-C02)

Mark your paper first. Then read the reasons for every question, including the ones you got right: the real exam uses the same wrong options again in new questions.

Each answer below has the right letter and why it is right, why each other option is wrong, the exam domain and task statement, and an official AWS page. We opened every page on 25 November 2026.

For a "Choose two" question, you get the mark only if both letters are right.

## Answers

**1. A. Elasticity**
Why: you add resources when demand rises and remove them when it falls, so capacity follows demand. AWS calls this elasticity.
Why not the others: B, economies of scale, is about AWS's lower prices from combining many customers, not about adding and removing servers. C, data sovereignty, is about where data is legally kept. D, fault isolation, is about limiting the damage of a failure.
Domain 1, task 1.1. <https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-your-workload-to-adapt-to-changes-in-demand.html>

**2. B. The customer**
Why: on Amazon EC2, the customer manages the guest operating system, including its updates and security patches. AWS looks after the hardware and the facilities.
Why not the others: A is wrong because owning the physical servers makes AWS responsible for the host, not for the guest operating system you run on it. C is wrong because a Partner who resells EC2 does not take over the customer's side of the model. D is wrong because EC2 does not patch the guest operating system for you; managed services such as Amazon RDS and AWS Lambda do.
Domain 2, task 2.1. <https://aws.amazon.com/compliance/shared-responsibility-model/>

**3. C. Run the instances in two or more Availability Zones in the Region**
Why: Availability Zones are isolated locations inside a Region. Instances in more than one zone protect the app from the failure of a single location.
Why not the others: A, a larger instance type, adds capacity but both instances still sit in the zone that fails. B adds a third instance to the same failing zone. D, an edge location, caches content for CloudFront; it does not run your app's servers.
Domain 3, task 3.2. <https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html>

**4. B. Amazon CloudFront**
Why: CloudFront delivers content through edge locations and serves cached copies from the edge location with the lowest latency for each user.
Why not the others: A, Route 53, is DNS: it answers which address to use but does not cache images. C, Direct Connect, is a private link from your own data centre to AWS, not a path to users. D, Elastic Load Balancing, spreads traffic across servers in one Region; it does not move content closer to users.
Domain 3, task 3.2. <https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html>

**5. D. AWS Artifact**
Why: AWS Artifact gives on-demand downloads of AWS compliance documents, such as ISO and SOC reports. AWS provides them free of charge.
Why not the others: A, AWS Config, records how your own resources are set up; it holds no AWS audit reports. B, Amazon Inspector, scans your workloads for software weaknesses. C, Trusted Advisor, checks your account against best practices.
Domain 2, task 2.2. <https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html>

**6. B. Go global in minutes**
Why: AWS describes this advantage as deploying to Regions around the world in a few clicks, which gives customers lower latency.
Why not the others: A, trading fixed expense for variable expense, is about paying as you use instead of buying up front. C, economies of scale, is about lower prices. D, no longer running data centres, is about where your effort goes. None of them is about reaching users on another continent quickly.
Domain 1, task 1.1. <https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html>

**7. A. Compute optimized**
Why: AWS says compute optimized instances suit work that needs high-performance processors, such as batch processing and media transcoding.
Why not the others: B, memory optimized, suits large data sets held in memory, such as in-memory databases. C, storage optimized, suits heavy reads and writes on local disks. D, burstable T instances, give a low baseline of CPU that can burst for short periods, which does not suit a long, CPU-heavy job every night.
Domain 3, task 3.3. <https://docs.aws.amazon.com/ec2/latest/instancetypes/co.html>

**8. C. Close the AWS account**
Why: a standalone account outside AWS Organizations needs root user credentials to close the account.
Why not the others: A, creating an IAM user, can be done by any IAM user with IAM permissions. B, creating a budget, needs only billing access, which an IAM user can be given. D, alternate contacts, AWS lets IAM users with the right permissions update; they do not need the root user.
Domain 2, task 2.3. <https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html>

**9. A and C**
Why: a Savings Plan lowers the price in return for a one- or three-year commitment, which suits steady use. Spot Instances suit work that can stop at any time.
Why not the others: B, On-Demand for both, is the full price with no discount for either workload. D, Dedicated Hosts, are physical servers for you alone, used for licensing or compliance; they cost more, not less. E, Spot for the web app, is risky: AWS can take Spot capacity back, and a web app that runs all day must not stop.
Domain 4, task 4.1. <https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html>

**10. D. Reliability**
Why: "Automatically recover from failure" and "Test recovery procedures" are two of the five design principles of the reliability pillar.
Why not the others: A, performance efficiency, is about using resources well as demand changes. B, cost optimization, is about avoiding needless cost. C, sustainability, is about reducing the environmental impact of your workloads.
Domain 1, task 1.2. <https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html>

**11. A. AWS Fargate**
Why: Fargate runs containers with Amazon ECS without servers or clusters of EC2 instances for you to manage.
Why not the others: B, EC2 Auto Scaling, adds and removes EC2 instances, so you still choose and patch them. C, AWS Outposts, puts AWS hardware in your own data centre. D, Lightsail, gives you simple servers and resources for small sites; it is not how ECS runs containers without servers.
Domain 3, task 3.3. <https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html>

**12. B. AWS CloudTrail**
Why: CloudTrail records actions taken by a user, role or AWS service as events. You can see who did what, to which resource, and when.
Why not the others: A, Inspector, scans for software weaknesses; it does not log who did what. C, Trusted Advisor, checks best practices. D, Macie, finds sensitive data in S3; it does not record API calls.
Domain 2, task 2.2. <https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html>

**13. D. Amazon RDS for PostgreSQL**
Why: Amazon RDS runs PostgreSQL and manages backups, software patching, failure detection and recovery. On EC2, the customer does these tasks.
Why not the others: A, DynamoDB, is a NoSQL database, so the team would have to stop using PostgreSQL. B, ElastiCache, is an in-memory cache, not the main database. C, Redshift, is a data warehouse for analytics, not a database for a running app.
Domain 3, task 3.4. <https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html>

**14. A. People**
Why: the People perspective of AWS CAF focuses on culture, organisational structure, leadership and workforce during the move to the cloud.
Why not the others: B, Platform, is about building the cloud platform and its architecture. C, Governance, is about steering the programme, managing risk and cost. D, Operations, is about running cloud services day to day. None of them is about skills and resistance to change.
Domain 1, task 1.3. <https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html>

**15. B and D**
Why: Lambda manages the underlying infrastructure, including server maintenance, capacity, scaling and patching. This leaves you to focus on your own code.
Why not the others: A, writing secure code, stays with you on every service. C, choosing the function's IAM permissions, stays with you: you give the function its role, as in P8. E, deciding what customer data to store, is always the customer's choice.
Domain 2, task 2.1. <https://docs.aws.amazon.com/lambda/latest/dg/welcome.html>

**16. C. Amazon DynamoDB**
Why: DynamoDB is a serverless NoSQL database with single-digit millisecond performance at any scale. AWS lists game state and player data as a use case.
Why not the others: A, RDS for MySQL, is a relational database on instances you size; it is not serverless. B, Redshift, is a data warehouse for analytics queries. D, Neptune, is a graph database for data about relationships.
Domain 3, task 3.4. <https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html>

**17. B. AWS does not charge for data transferred in to AWS**
Why: AWS says that in most cases there is no charge for inbound data transfer. Outbound data transfer is one of the three main drivers of cost.
Why not the others: A is the wrong way round: outbound data is charged, inbound mostly is not. C is wrong because free inbound transfer is the general rule, not a Free plan benefit. D is wrong because S3 charges for data transfer out too, as you priced in P8 task 18.
Domain 4, task 4.1. <https://docs.aws.amazon.com/whitepapers/latest/how-aws-pricing-works/key-principles.html>

**18. C. Rehost**
Why: rehost, also called "lift and shift", moves applications to AWS without changing them. AWS suggests improving them after the move.
Why not the others: A, refactor, changes the application's architecture, which the company does not plan to do now. B, repurchase, replaces the app with a different product, usually software as a service. D, retire, switches the app off.
Domain 1, task 1.3. <https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html>

**19. D. Network ACLs work at the subnet level, and security groups work at the instance level**
Why: this is the first line of AWS's comparison table.
Why not the others: A is wrong twice: security groups work at the instance level and have allow rules only. B is wrong because network ACLs are stateless, so you must allow return traffic yourself; security groups are the stateful ones. C describes network ACLs, which check rules in number order; a security group looks at all its rules before it decides.
Domain 3, task 3.5. <https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html>

**20. A. AWS IAM Identity Center**
Why: IAM Identity Center manages workforce access to many AWS accounts from one place. Users sign in once through the AWS access portal.
Why not the others: B, Cognito, handles sign-up and sign-in for your own app's customers, not for staff across AWS accounts. C, AWS RAM, shares resources such as subnets between accounts; it does not sign people in. D, separate IAM users in every account, means six passwords per person and is hard to manage, the opposite of one sign-in.
Domain 2, task 2.3. <https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html>

**21. D. AWS CloudFormation**
Why: a CloudFormation template describes your resources once. You reuse it to create the same resources in many Regions in a repeatable way. It plays the part OpenTofu played in P11.
Why not the others: A, the console, means manual clicks, which the team wants to avoid. B, AWS Config, records and checks configuration; it does not create resources. C, Trusted Advisor, gives recommendations; it builds nothing.
Domain 3, task 3.1. <https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html>

**22. B. Trade fixed expense for variable expense**
Why: instead of investing heavily in servers before you know your use, you pay only when you consume computing resources.
Why not the others: A, go global in minutes, is about reaching users worldwide. C, speed and agility, is about how fast you can try new resources. D, economies of scale, is about AWS's lower prices. The question is about how the company pays, which is fixed against variable expense.
Domain 1, task 1.4. <https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html>

**23. C. AWS Config**
Why: AWS Config keeps the configuration history of resources, including security group rules. Config rules flag resources that break your rules.
Why not the others: A, AWS Artifact, holds AWS's own compliance reports, not your settings. B, AWS Shield, protects against DDoS attacks. D, Macie, finds sensitive data in S3.
Domain 2, task 2.2. <https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html>

**24. A and D**
Why: Elastic Load Balancing sends traffic only to healthy targets. EC2 Auto Scaling adds or removes instances as demand changes.
Why not the others: B, AWS Backup, copies data for recovery; it neither spreads traffic nor scales. C, Athena, runs SQL queries on files in S3. E, AWS Artifact, holds compliance reports.
Domain 3, task 3.3. <https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html>

**25. B. AWS Organizations with consolidated billing**
Why: consolidated billing gives one bill for many accounts and combines their usage, which shares volume discounts. It costs nothing extra.
Why not the others: A, six budgets, send alerts but still leave six bills and no combined usage. C, Pricing Calculator, estimates future costs; it does not bill anything. D, Cost and Usage Reports, give detailed data per account but do not merge the bills or the discounts.
Domain 4, task 4.2. <https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html>

**26. A and D**
Why: AWS recommends MFA for the root user, and an administrative user for everyday tasks. You did both in P13 task 9.
Why not the others: B, root access keys, AWS says not to create: anyone who steals them controls the whole account. C, daily work as root, is what the administrative user is for, and IAM policies cannot limit the root user. E, sharing the root password, spreads the most powerful credential in the account.
Domain 2, task 2.3. <https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html>

**27. B. Create an S3 Lifecycle rule that moves the invoices to an S3 Glacier storage class after 30 days**
Why: Lifecycle rules move objects to lower-cost storage classes on a schedule. AWS gives archiving for regulations as an example use.
Why not the others: A, S3 Standard for seven years, works but costs the most for data nobody reads. C, an instance store volume, loses its data when the instance stops or terminates, so it cannot keep records for seven years. D, an EBS volume, is block storage for one instance and costs more than an archive class for rarely read files.
Domain 3, task 3.6. <https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html>

**28. C. Sustainability**
Why: "Maximize utilization" is a sustainability design principle. It asks you to right-size workloads and reduce idle resources to save energy.
Why not the others: A, operational excellence, is about running and improving operations. B, security, is about protecting data and systems. D, reliability, is about recovering from failure. The goal named in the question is energy use, which belongs to sustainability.
Domain 1, task 1.2. <https://docs.aws.amazon.com/wellarchitected/latest/framework/sus-design-principles.html>

**29. A. AWS Key Management Service (AWS KMS)**
Why: AWS KMS creates and controls the keys that encrypt your data. Key policies decide who can use each key.
Why not the others: B, ACM, provides TLS certificates for encryption in transit, like the HTTPS certificate in P13, not keys for data at rest. C, Macie, finds sensitive data; it does not encrypt it. D, AWS WAF, filters web requests.
Domain 2, task 2.2. <https://docs.aws.amazon.com/kms/latest/developerguide/overview.html>

**30. B and D**
Why: AWS says a Region close to your users lowers latency. You also choose Regions to meet legal requirements about where you keep data.
Why not the others: A is wrong because a second Region does not replace backups; a mistake or bad data can copy to both. C is wrong because you cannot make an Availability Zone larger; zones belong to AWS. E is wrong because the shared responsibility model stays the same in every Region.
Domain 3, task 3.2. <https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html>

**31. B. Bring Your Own License (BYOL)**
Why: with BYOL, you reuse licences you already own on AWS resources. AWS License Manager helps you track them.
Why not the others: A, a Savings Plan, discounts compute in return for a commitment; it says nothing about licences. C, licence-included pricing, is the model the company wants to avoid: the licence cost is built into the instance price. D, a Spot request, buys spare capacity cheaply and has nothing to do with licences.
Domain 1, task 1.4. <https://docs.aws.amazon.com/license-manager/latest/userguide/license-manager.html>

**32. D. AWS Secrets Manager**
Why: Secrets Manager replaces hard-coded credentials with a call at run time. It can rotate secrets on an automatic schedule.
Why not the others: A, AWS Artifact, holds compliance reports. B, ACM, manages TLS certificates, not database passwords. C, Cognito, signs in your app's users; it does not store the app's own secrets.
Domain 2, task 2.3. <https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html>

**33. B and E**
Why: Amazon Transcribe converts speech to text. Amazon Comprehend finds the sentiment of a text: positive, negative, neutral or mixed.
Why not the others: A, Polly, goes the other way: text to speech. C, Rekognition, analyses images and video. D, Textract, reads text from scanned documents, not from audio.
Domain 3, task 3.7. <https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html> and <https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html>

**34. A. AWS Pricing Calculator**
Why: AWS Pricing Calculator is a free planning tool that models solutions before you build them. You used it in P8 task 19.
Why not the others: B, Cost Explorer, shows costs you have already had, so it has nothing to show before you build. C, AWS Budgets, alerts you when real or forecast spending passes a limit. D, Cost and Usage Reports, list detailed past usage.
Domain 4, task 4.2. <https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html>

**35. B and E**
Why: AWS WAF blocks common attack patterns such as SQL injection. AWS Shield is a managed DDoS protection service.
Why not the others: A, Macie, finds sensitive data in S3. C, AWS Artifact, holds compliance reports. D, Inspector, scans your own software for known weaknesses; it does not filter incoming requests.
Domain 2, task 2.4. <https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html>

**36. A and D**
Why: AWS says the cloud can help you lower costs, reduce business risks and improve operational efficiency.
Why not the others: B is wrong because security controls stay the customer's job under the shared responsibility model. C is wrong because AWS promises no saving for every workload; a badly sized workload can cost more. E is wrong because the CAF's People perspective exists to train staff for the change.
Domain 1, task 1.3. <https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/welcome.html>

**37. B. Amazon SNS**
Why: SNS sends one message from a topic to many subscribers, including SQS queues, email addresses and SMS numbers. AWS calls this "fanout", the same idea as Redis pub/sub in P9.
Why not the others: A, SQS, holds messages for one consumer to take; it does not copy one message to email, SMS and a queue. C, SES, sends email only. D, Step Functions, runs a workflow of steps; it is not a fan-out messaging service.
Domain 3, task 3.8. <https://docs.aws.amazon.com/sns/latest/dg/welcome.html>

**38. C. Amazon GuardDuty**
Why: GuardDuty reads CloudTrail management events, VPC flow logs and DNS logs as soon as you turn it on. You do not need to enable anything else.
Why not the others: A, Inspector, scans workloads for software weaknesses, not logs for threats. B, AWS Config, records and checks resource settings. D, AWS Artifact, holds compliance reports.
Domain 2, task 2.4. <https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html>

**39. D. Move the workload to a smaller instance type that still meets its needs**
Why: rightsizing means matching resource size to real use. AWS Compute Optimizer gives rightsizing recommendations to reduce cost.
Why not the others: A, a three-year Savings Plan, locks in the oversized instance for longer. B, a second instance, doubles the waste. C, a Dedicated Host, costs more and does nothing about the idle CPU.
Domain 1, task 1.4. <https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html>

**40. C. 24x7 answers to account and billing questions, plus documentation, technical papers and support forums**
Why: these are Basic Support features for every customer.
Why not the others: A, a designated Technical Account Manager, comes with Enterprise Support and Unified Operations. B, 24x7 phone access to Cloud Support Engineers, starts at Business Support+. D, critical workload reviews and personalised runbooks, come with Unified Operations.
Domain 4, task 4.3. <https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html>

## Answer grid

| Q | Answer | Q | Answer | Q | Answer | Q | Answer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | A | 11 | A | 21 | D | 31 | B |
| 2 | B | 12 | B | 22 | B | 32 | D |
| 3 | C | 13 | D | 23 | C | 33 | B, E |
| 4 | B | 14 | A | 24 | A, D | 34 | A |
| 5 | D | 15 | B, D | 25 | B | 35 | B, E |
| 6 | B | 16 | C | 26 | A, D | 36 | A, D |
| 7 | A | 17 | B | 27 | B | 37 | B |
| 8 | C | 18 | C | 28 | C | 38 | C |
| 9 | A, C | 19 | D | 29 | A | 39 | D |
| 10 | D | 20 | A | 30 | B, D | 40 | C |

## Scoring guide by domain

Count your marks in each domain with the table below. This mock exam is not scaled like the real one. Aim for 32 of 40 before you book, so you have a margin.

| Domain | Questions | Your target | If you score below the target, restudy |
| --- | --- | --- | --- |
| 1 Cloud Concepts | 1, 6, 10, 14, 18, 22, 28, 31, 36, 39 (10 questions) | 8 of 10 | CPE modules 1, 12 and 13. The six advantages of cloud computing. The six Well-Architected pillars and their design principles. AWS CAF perspectives. The seven migration strategies. Study plan days 2 to 4. |
| 2 Security and Compliance | 2, 5, 8, 12, 15, 20, 23, 26, 29, 32, 35, 38 (12 questions) | 10 of 12 | CPE modules 9 and 10. The shared responsibility model for EC2, RDS and Lambda. Root user tasks and best practices. The security services table in `README.md`. Study plan days 6 to 9. |
| 3 Cloud Technology and Services | 3, 4, 7, 11, 13, 16, 19, 21, 24, 27, 30, 33, 37 (13 questions) | 10 of 13 | CPE modules 2 to 8. Regions, Availability Zones and edge locations. Database, network and storage choices. The AI/ML service names. Study plan days 5, 10, 11, 13, 14 and 15. |
| 4 Billing, Pricing, and Support | 9, 17, 25, 34, 40 (5 questions) | 4 of 5 | CPE module 11. EC2 purchasing options. Consolidated billing. Which cost tool does which job. Support plans. Study plan days 16 and 17. |

### What your total means

| Total | What to do next |
| --- | --- |
| 32 to 40 | You are ready to try the AWS Official Practice Question Set. If you pass that too, book the exam. |
| 26 to 31 | Restudy every domain below its target for two or three days. Then sit this mock exam again. |
| 25 or fewer | Go back to week 1 of `study-plan.md` and finish the Cloud Practitioner Essentials course before you try again. |

When you sit this mock exam a second time, you will remember some answers. Read each reason again and say it in your own words. If you cannot, restudy that topic.
