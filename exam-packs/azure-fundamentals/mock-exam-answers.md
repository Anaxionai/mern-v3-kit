# AZ-900 mock exam: answers and scoring guide

Open this file only after you finish `mock-exam.md`. Each answer gives the correct letter and why it is right, why each other option is wrong, the skill area, and one official Microsoft Learn page that supports it. We checked every page on 25 November 2026.

Read the reasons for every question, including the ones you got right. The real exam uses the same wrong options again in new questions.

Score one point per question. A "Choose two" question scores one point only when both letters are right. The maximum is 40.

## Answers

### Question 1

- **Answer:** D
- **Why:** You always own the accounts and identities in your environment, whatever the service type.
- **Why not the others:** A, B and C are all physical: disks in the datacenter, power and cooling, and network cables. The provider always owns the physical datacenter, network and hosts.
- **Skill area:** Describe cloud concepts
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/4-describe-shared-responsibility-model>

### Question 2

- **Answer:** A
- **Why:** An availability zone is one or more physically separate datacenters in a region, each with independent power, cooling and networking.
- **Why not the others:** B describes a region pair. C describes a sovereign region. D describes a resource group.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure>

### Question 3

- **Answer:** C
- **Why:** Some inbound data transfers into Azure datacenters are free, and outbound transfers are priced by billing zone.
- **Why not the others:** A is the wrong way round: data leaving Azure is what you pay for, as you saw on AWS in P8. B is wrong because the price depends on the billing zone. D is wrong because a billing zone is a group of regions used for pricing, not an availability zone.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/2-describe-factors-affect-costs-azure>

### Question 4

- **Answer:** A
- **Why:** A private cloud is used by a single organisation and gives its IT team much greater control.
- **Why not the others:** B describes a public cloud. C is wrong because a private cloud still needs hardware that the organisation buys and maintains. D is wrong because a third party can host a private cloud in its own datacenter.
- **Skill area:** Describe cloud concepts
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models>

### Question 5

- **Answer:** B
- **Why:** Every resource must belong to exactly one resource group at a time.
- **Why not the others:** A is wrong because a resource sits in one resource group only, though you can move it. C is wrong because resource groups cannot be nested. D is wrong because a resource group cannot be renamed after you create it.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure>

### Question 6

- **Answer:** D
- **Why:** Spot Virtual Machines use unused Azure capacity at reduced prices, but Azure can reclaim that capacity. That suits interruptible work, such as batch jobs that can restart.
- **Why not the others:** A and B both ask you to commit for one or three years, which suits steady, predictable use, not a job that can be interrupted. C, pay-as-you-go, is the full price with no discount.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/7a-describe-cost-optimization-options>

### Question 7

- **Answer:** C
- **Why:** A hybrid cloud connects public and private clouds. Microsoft gives this exact use: a private cloud surges into public cloud resources for a temporary rise in demand.
- **Why not the others:** A, public cloud only, means giving up the servers the hospital wants to keep. B, private cloud only, gives no extra capacity for the busy weeks. D, multicloud, means using more than one public cloud provider, which the question does not describe.
- **Skill area:** Describe cloud concepts
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models>

### Question 8

- **Answer:** C
- **Why:** Azure Container Instances is the fastest and simplest way to run a container in Azure, with no virtual machines to manage.
- **Why not the others:** A, AKS, is an orchestration service for a fleet of containers, which the developer does not want to set up; it is Kubernetes, as in P12. B, scale sets, are groups of virtual machines. D, Azure Virtual Desktop, gives people Windows desktops.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/5-containers>

### Question 9

- **Answer:** B
- **Why:** When the alert condition is met, Azure shows a budget alert in cost alerts and emails the people on the alert list.
- **Why not the others:** A and C are wrong because a budget changes or stops resources only if you set up automation for it, the same lesson as the AWS budget in MAP task 16. D is wrong because the alert is raised when spending crosses the threshold, not at the end of the month.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/6-describe-azure-tool>

### Question 10

- **Answer:** D
- **Why:** Up-front spending on servers and datacenter space is capital expenditure. Paying for cloud services as you use them is operational expenditure.
- **Why not the others:** A has the two words the wrong way round. B is wrong because the college no longer buys the servers; it pays for their use. C is wrong because buying servers was CapEx, so the spending did change type.
- **Skill area:** Describe cloud concepts
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/6-describe-consumption-based-model>

### Question 11

- **Answer:** D
- **Why:** In an extensive outage, Azure prioritises one region out of every pair.
- **Why not the others:** A is wrong because planned updates roll out to one region of a pair at a time, so both are never down for an update together. B is wrong because some regions have no pair. C is wrong because most pairs are in the same geography; only a few are not.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure>

### Question 12

- **Answer:** A
- **Why:** The pricing calculator estimates the cost of Azure resources, including storage redundancy options, before you provision them. Nothing is created and nothing is charged. You used it in P8 task 27.
- **Why not the others:** B, cost analysis, shows what you have already spent on deployed resources, so it has nothing to show before you deploy. C, Azure Advisor, gives recommendations on resources you already run. D, Service Health, reports Azure outages and maintenance.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/3-compare-pricing-total-cost-of-ownership-calculators>

### Question 13

- **Answer:** A
- **Why:** Adding or removing resources, such as virtual machines, is horizontal scaling.
- **Why not the others:** B, vertical scaling, changes the CPU or RAM of one resource. C, a region pair failover, is disaster recovery after a regional outage. D is wrong because renting virtual machines for a few days is pay-as-you-go spending (OpEx), not an up-front purchase.
- **Skill area:** Describe cloud concepts
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/2-high-availability-scalability-cloud>

### Question 14

- **Answer:** D
- **Why:** Scale sets manage groups of identical, load-balanced VMs and can scale out or in based on demand.
- **Why not the others:** A, an availability set, spreads VMs across update and fault domains to survive maintenance or a hardware failure; it does not add or remove VMs. B, Azure Virtual Desktop, gives people desktops. C, a region pair, is for disaster recovery between regions.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/2-virtual-machines>

### Question 15

- **Answer:** C
- **Why:** A tag is a name and value pair on a resource. Tags let you group resources to report costs and allocate internal cost centres, as `project = "shortly"` did on AWS in P13.
- **Why not the others:** A, a resource lock, stops deletion or changes; it does not label costs. B, a management group, organises subscriptions, not single resources spread across resource groups. D, an availability zone, is a physical location.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/7-describe-purpose-of-tags>

### Question 16

- **Answer:** B
- **Why:** Microsoft defines reliability as the ability of a system to recover from failures and continue to function.
- **Why not the others:** A, scalability, is adjusting resources to meet demand. C, manageability, is about how you manage the cloud and manage resources in it. D, predictability, is about knowing performance and cost in advance.
- **Skill area:** Describe cloud concepts
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/3-reliability-predictability-cloud>

### Question 17

- **Answer:** A and C
- **Why:** Azure generates separate billing reports and invoices for each subscription. Subscriptions inherit policies and conditions from their management group.
- **Why not the others:** B is wrong because each management group or subscription has only one parent. D is wrong because management groups sit above subscriptions, which sit above resource groups.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/6-describe-azure-management-infrastructure>

### Question 18

- **Answer:** D
- **Why:** Azure Policy can prevent noncompliant resources from being created, such as resources outside the allowed locations. It also evaluates resources that existed before the policy and flags those that break it.
- **Why not the others:** A, RBAC, controls who can act on resources, not where resources may be created. B, a ReadOnly lock, freezes the resource it is on; it neither restricts regions nor reports older resources. C, Microsoft Purview, governs data, such as where sensitive data lives.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/3-describe-purpose-azure-policy>

### Question 19

- **Answer:** B and D
- **Why:** Management in the cloud is how you manage resources yourself: through a web portal, a command-line interface, APIs or PowerShell.
- **Why not the others:** A and C are things Azure does for you, such as scaling and replacing failing resources. Microsoft calls those management of the cloud.
- **Skill area:** Describe cloud concepts
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5-manageability-cloud>

### Question 20

- **Answer:** B
- **Why:** App Service hosts web apps and REST APIs without you managing infrastructure. It supports Node.js among its languages, offers automatic scaling, and deploys automatically from GitHub.
- **Why not the others:** A, Virtual Machines, means managing servers, which the team wants to avoid. C, Azure Virtual Desktop, gives people Windows desktops. D, Azure Data Box, is a physical device for moving large amounts of data into Azure.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/7-describe-application-hosting-options>

### Question 21

- **Answer:** A
- **Why:** Resource locks apply regardless of RBAC permissions. Even an owner must remove the lock before the blocked action can happen.
- **Why not the others:** B is wrong for the same reason: the Owner role does not override a lock. C is wrong because a lock on a resource group protects the resources inside it too. D is wrong because Azure never changes a lock by itself; only someone with permission can change or remove it.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/4-describe-purpose-resource-locks>

### Question 22

- **Answer:** C
- **Why:** Microsoft says cloud providers are typically well suited to handle DDoS attacks.
- **Why not the others:** A is wrong because with IaaS you patch your own operating system, as on the EC2 server in P13. B is wrong because templates let you update and correct resources at scale. D is wrong because cloud-based auditing can flag noncompliant resources in any cloud model.
- **Skill area:** Describe cloud concepts
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/4-security-governance-cloud>

### Question 23

- **Answer:** B and C
- **Why:** A private endpoint has a private IP address from the virtual network's address space. Traffic between peered virtual networks travels on the Microsoft backbone and never enters the public internet.
- **Why not the others:** A describes VPN Gateway, not ExpressRoute; ExpressRoute is a private connection that does not go over the public internet. D is wrong because you cannot buy a domain name in Azure DNS; you buy it elsewhere and host its records in Azure DNS.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/2-virtual-network>

### Question 24

- **Answer:** B
- **Why:** Microsoft Purview gives a unified view of data on-premises, in multiple clouds and in SaaS apps, including Amazon S3. It offers sensitive data classification and end-to-end data lineage.
- **Why not the others:** A, Azure Policy, enforces rules on how Azure resources are set up; it does not map or classify data. C, Azure Arc, manages servers and Kubernetes clusters outside Azure. D, Azure Monitor, collects logs and metrics.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/2-describe-purpose-microsoft-purview>

### Question 25

- **Answer:** A
- **Why:** In PaaS, the provider maintains the operating systems, middleware and development tools. You write and deploy your code, and you do not handle licensing or patching for operating systems and databases.
- **Why not the others:** B, IaaS, leaves operating system patches with you. C, SaaS, gives you a finished application, so you would not write your own code. D, an on-premises datacenter, leaves everything with you.
- **Skill area:** Describe cloud concepts
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/3-describe-platform-service>

### Question 26

- **Answer:** C
- **Why:** Zone-redundant storage copies data synchronously across three availability zones in the primary region.
- **Why not the others:** A, LRS, keeps all copies in one datacenter. B, GRS, keeps three copies in one datacenter and adds copies in a second region. D, RA-GZRS, adds a second region and read access to it, which the company does not need.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/3-redundancy>

### Question 27

- **Answer:** D
- **Why:** Azure Cloud Shell runs in the browser with no local installation. It supports both the Azure CLI and Azure PowerShell, and it knows who you are when you sign in.
- **Why not the others:** A, Storage Explorer, is a desktop app you must install, and it manages storage, not CLI commands. B, Azure Arc, brings non-Azure servers under Azure management. C, Azure Advisor, gives recommendations.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/2-describe-interacting-azure>

### Question 28

- **Answer:** B
- **Why:** With SaaS you use a fully developed application, and the provider manages almost all of the application stack. Email is one of Microsoft's own SaaS examples.
- **Why not the others:** A, IaaS, would leave the school running servers and the email software. C, PaaS, gives a platform to build your own application on. D, a private cloud, is infrastructure for one organisation, which the school would still have to run.
- **Skill area:** Describe cloud concepts
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/4-describe-software-service>

### Question 29

- **Answer:** D
- **Why:** The archive tier suits data that is rarely accessed, with flexible latency needs. It has the lowest storage cost, but the highest rehydration delay and access cost.
- **Why not the others:** A, Hot, is for data read often and has the highest storage cost. B, Cool, and C, Cold, cost less to store than Hot, but more than Archive.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/4-describe-azure-storage-services>

### Question 30

- **Answer:** C
- **Why:** Azure Arc extends Azure compliance and monitoring to hybrid and multicloud configurations. It can manage servers and Kubernetes clusters that run outside Azure.
- **Why not the others:** A, AKS, runs Kubernetes clusters inside Azure; it does not manage clusters in another cloud. B, Azure Migrate, helps move workloads into Azure. D, Azure Virtual Desktop, gives people desktops.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/3-describe-purpose-of-azure-arc>

### Question 31

- **Answer:** D
- **Why:** An event wakes an Azure function, so no resources stay provisioned between events. Azure charges only for the CPU time used while the function runs, like the Lambda function in P8.
- **Why not the others:** A is wrong because you do not rent a virtual machine for a function, so nothing is billed by the hour while idle. B is wrong because the provider manages the operating system. C is wrong because a function sleeps until an event starts it.
- **Skill area:** Describe cloud concepts
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/6-functions>

### Question 32

- **Answer:** A
- **Why:** Azure Data Box ships a physical storage device to you for large transfers. It suits very large data sets, often tens of terabytes or more, when network bandwidth is limited.
- **Why not the others:** B, AzCopy, and D, Storage Explorer, both copy data over the network, which is slow here. C, Azure File Sync, keeps file shares in step with local servers; it is not for a one-off bulk move.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/6-identify-azure-data-migration-options>

### Question 33

- **Answer:** A and C
- **Why:** ARM templates describe the resources you want in declarative JSON, like your OpenTofu files in P11. Azure Resource Manager receives, authenticates and authorises every request from Azure tools before the service acts.
- **Why not the others:** B is wrong because a declarative template states the end result; Resource Manager works out the order. D is wrong because Bicep files are turned into ARM templates and deployed through Resource Manager.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/4-describe-azure-resource-manager-azure-arm-templates>

### Question 34

- **Answer:** C
- **Why:** Microsoft Entra Domain Services provides domain join, group policy, LDAP and Kerberos authentication without domain controllers to manage. It suits older apps that cannot use modern authentication.
- **Why not the others:** A, Conditional Access, decides when a sign-in is allowed or needs MFA; it does not provide LDAP or Kerberos. B, RBAC, grants permissions on Azure resources. D, Purview, governs data.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/2-directory-services>

### Question 35

- **Answer:** B
- **Why:** Azure Advisor evaluates your resources and recommends changes for reliability, security, performance, operational excellence and cost.
- **Why not the others:** A, Service Health, tells you about Azure outages and maintenance. C, Azure Policy, enforces rules but does not suggest savings. D, Purview, governs data.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/2-describe-purpose-of-azure-advisor>

### Question 36

- **Answer:** A
- **Why:** Conditional Access uses signals such as location to decide whether to allow access, ask for MFA or block. A user at a known location might not be asked for a second factor.
- **Why not the others:** B, Azure Policy, governs how resources are set up, not how people sign in. C, a resource lock, stops resources being changed or deleted. D, Azure Advisor, gives recommendations.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/5-conditional-access>

### Question 37

- **Answer:** D
- **Why:** Resource Health looks at individual resources, such as one virtual machine. It shows whether the issue is on Azure's side or yours.
- **Why not the others:** A, Azure Status, shows the health of Azure services across all regions, not of your one VM. B, cost analysis, shows spending. C, Azure Advisor, gives recommendations, not the current health of a resource.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/3-describe-azure-service-health>

### Question 38

- **Answer:** B
- **Why:** A Reader assignment at subscription scope lets the user view every resource group and resource in that subscription. Access granted at a parent scope is inherited by all of its child scopes.
- **Why not the others:** A is wrong because Reader can only view; deleting needs a role such as Contributor. C is wrong because the scope is one subscription, not the whole organisation. D is wrong because changing role assignments needs a role such as Owner, not Reader.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/6-role-based-access-control>

### Question 39

- **Answer:** C
- **Why:** Application Insights is an Azure Monitor feature for web apps that run in Azure, on-premises or in another cloud. It tracks request rates, response times and failure rates, the same signals you measured with Prometheus in P12 and P13.
- **Why not the others:** A, Azure Advisor, gives recommendations about Azure resources. B, Service Health, reports problems in Azure itself, not in your app. D, Defender for Cloud, assesses security, not request performance.
- **Skill area:** Describe Azure management and governance
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/4-describe-azure-monitor>

### Question 40

- **Answer:** B and D
- **Why:** Defender for Cloud can protect resources in other clouds, including AWS. It groups its recommendations and calculates a secure score, so teams can decide which fixes come first.
- **Why not the others:** A is wrong because Zero Trust trusts no request because of where it comes from; every request is verified, even inside the network. C is wrong because Azure RBAC is an allow model: if you have two role assignments, their permissions add up.
- **Skill area:** Describe Azure architecture and services
- **Source:** <https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/9-describe-microsoft-defender-for-cloud>

## Scoring guide

### Step 1: score each skill area

| Skill area | Questions | Points | Target | Your score |
| --- | --- | --- | --- | --- |
| Describe cloud concepts | 1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31 | 11 | 9 | |
| Describe Azure architecture and services | 2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 34, 36, 38, 40 | 15 | 12 | |
| Describe Azure management and governance | 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 35, 37, 39 | 14 | 11 | |
| **Total** | | **40** | **32** | |

Each target is 80% of the points, rounded down. This mock exam is not scored like the real exam. Do not convert your mark into Microsoft's pass mark of 700.

### Step 2: restudy where you fell short

For every area below its target, find the questions you missed in the table below. Reread the module for each one, then reread the source page in its answer.

| Skill area | Questions | Module to restudy |
| --- | --- | --- |
| Describe cloud concepts | 1, 4, 7, 10 | [Describe cloud computing](https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/) |
| Describe cloud concepts | 13, 16, 19, 22 | [Describe the benefits of using cloud services](https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/) |
| Describe cloud concepts | 25, 28 | [Describe cloud service types](https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/) |
| Describe cloud concepts | 31 | [Describe Azure compute services](https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/) |
| Describe Azure architecture and services | 2, 5, 11, 17 | [Describe the core architectural components of Azure](https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/) |
| Describe Azure architecture and services | 8, 14, 20 | [Describe Azure compute services](https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/) |
| Describe Azure architecture and services | 23 | [Describe Azure networking services](https://learn.microsoft.com/en-us/training/modules/describe-azure-networking-services/) |
| Describe Azure architecture and services | 26, 29, 32 | [Describe Azure storage services](https://learn.microsoft.com/en-us/training/modules/describe-azure-storage-services/) |
| Describe Azure architecture and services | 34, 36, 38, 40 | [Describe Azure identity, access, and security](https://learn.microsoft.com/en-us/training/modules/describe-azure-identity-access-security/) |
| Describe Azure management and governance | 3, 6, 9, 12, 15 | [Describe cost management in Azure](https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/) |
| Describe Azure management and governance | 18, 21, 24 | [Describe features and tools in Azure for governance and compliance](https://learn.microsoft.com/en-us/training/modules/describe-features-tools-azure-for-governance-compliance/) |
| Describe Azure management and governance | 27, 30, 33 | [Describe features and tools for managing and deploying Azure resources](https://learn.microsoft.com/en-us/training/modules/describe-features-tools-manage-deploy-azure-resources/) |
| Describe Azure management and governance | 35, 37, 39 | [Describe monitoring tools in Azure](https://learn.microsoft.com/en-us/training/modules/describe-monitoring-tools-azure/) |

Then answer that week's self-check in `study-plan.md` again, without notes.

### Step 3: decide what to do next

| Total score | What to do |
| --- | --- |
| 32 to 40 | Take Microsoft's free [practice assessment on AI Skills Navigator](http://aka.ms/AZ900-PA). If you also score 80% or more there, you are ready to book. |
| 24 to 31 | Spend one more week on the modules from Step 2. Then take the practice assessment. |
| 0 to 23 | Repeat the study plan week for your weakest skill area. Then sit this mock exam again. |

Keep each restudy session to the modules this guide names. Rereading everything takes longer and helps less.
