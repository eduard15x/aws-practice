const searchInput = document.getElementById('searchInput');
const termsContainer = document.getElementById('termsContainer');
const filterButtons = document.querySelectorAll('.filter-btn');

// AWS terms organized by category
const awsTerms = [
    // Compute
    {
        category: 'compute',
        title: 'EC2 (Elastic Compute Cloud)',
        definition: 'Provides resizable compute capacity in the cloud. It allows you to launch virtual servers and manage them as needed.',
        example: 'Running a web application on EC2 instances with auto-scaling based on traffic.'
    },
    {
        category: 'compute',
        title: 'Lambda',
        definition: 'A serverless compute service that lets you run code without managing servers. You only pay for compute time you consume.',
        example: 'Running a function triggered by an S3 upload to process images automatically.'
    },
    {
        category: 'compute',
        title: 'ECS (Elastic Container Service)',
        definition: 'A container orchestration service for running Docker containers at scale on AWS infrastructure.',
        example: 'Deploying microservices in Docker containers using ECS clusters.'
    },
    {
        category: 'compute',
        title: 'EKS (Elastic Kubernetes Service)',
        definition: 'A managed Kubernetes service that simplifies running Kubernetes on AWS without managing the control plane.',
        example: 'Running containerized applications using Kubernetes on AWS infrastructure.'
    },

    // Storage
    {
        category: 'storage',
        title: 'S3 (Simple Storage Service)',
        definition: 'Object storage service for storing and retrieving any amount of data from anywhere on the web.',
        example: 'Storing application backups, static website assets, or large data files in S3 buckets.'
    },
    {
        category: 'storage',
        title: 'EBS (Elastic Block Store)',
        definition: 'Block-level storage volumes for use with EC2 instances. Provides persistent storage that can be attached/detached.',
        example: 'Using EBS volumes as hard drives for EC2 instances running databases.'
    },
    {
        category: 'storage',
        title: 'EFS (Elastic File System)',
        definition: 'A scalable, fully managed Network File System (NFS) for use with EC2 instances and on-premises servers.',
        example: 'Sharing a file system across multiple EC2 instances for collaborative applications.'
    },
    {
        category: 'storage',
        title: 'Glacier',
        definition: 'Low-cost cloud storage service for long-term archival and disaster recovery with retrieval times from minutes to hours.',
        example: 'Archiving old database backups and compliance records for cost-effective long-term storage.'
    },

    // Database
    {
        category: 'database',
        title: 'RDS (Relational Database Service)',
        definition: 'Managed relational database service supporting MySQL, PostgreSQL, Oracle, SQL Server, and MariaDB.',
        example: 'Running a production PostgreSQL database without managing server maintenance.'
    },
    {
        category: 'database',
        title: 'DynamoDB',
        definition: 'A fully managed NoSQL database service with fast and predictable performance for any scale.',
        example: 'Storing user session data or IoT device readings with millisecond latency.'
    },
    {
        category: 'database',
        title: 'ElastiCache',
        definition: 'In-memory caching service supporting Redis and Memcached for improving application performance.',
        example: 'Caching database query results to reduce load and improve response times.'
    },
    {
        category: 'database',
        title: 'Redshift',
        definition: 'A fully managed data warehouse service for analyzing large datasets using SQL.',
        example: 'Analyzing terabytes of sales and customer data for business intelligence.'
    },

    // Networking
    {
        category: 'networking',
        title: 'VPC (Virtual Private Cloud)',
        definition: 'A logically isolated network environment where you can launch AWS resources and control network configuration.',
        example: 'Creating a private network with public and private subnets for your application infrastructure.'
    },
    {
        category: 'networking',
        title: 'CloudFront',
        definition: 'A global content delivery network (CDN) service that accelerates delivery of content to users.',
        example: 'Serving static website assets from edge locations closest to your users worldwide.'
    },
    {
        category: 'networking',
        title: 'Route 53',
        definition: 'A highly available and scalable Domain Name System (DNS) web service.',
        example: 'Managing domain names and routing traffic to different AWS resources based on policies.'
    },
    {
        category: 'networking',
        title: 'ALB (Application Load Balancer)',
        definition: 'A load balancing service that distributes incoming traffic across multiple targets for high availability.',
        example: 'Distributing traffic across EC2 instances running web servers.'
    }
];

let currentFilter = 'all';

function renderTerms(terms) {
    termsContainer.innerHTML = '';

    if (terms.length === 0) {
        termsContainer.innerHTML = '<div class="no-results">No AWS services found matching your search.</div>';
        return;
    }

    terms.forEach(term => {
        const card = document.createElement('div');
        card.className = 'term-card';
        card.innerHTML = `
            <span class="category-badge">${term.category}</span>
            <h3 class="term-title">${term.title}</h3>
            <p class="term-definition">${term.definition}</p>
            <p class="term-example"><strong>Example:</strong> ${term.example}</p>
        `;
        termsContainer.appendChild(card);
    });
}

function filterTerms(query, category) {
    const lowerQuery = query.toLowerCase();
    return awsTerms.filter(term => {
        const matchesSearch =
            term.title.toLowerCase().includes(lowerQuery) ||
            term.definition.toLowerCase().includes(lowerQuery);
        const matchesCategory = category === 'all' || term.category === category;
        return matchesSearch && matchesCategory;
    });
}

function updateDisplay() {
    const query = searchInput.value;
    const filtered = filterTerms(query, currentFilter);
    renderTerms(filtered);
}

searchInput.addEventListener('input', updateDisplay);

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.category;
        updateDisplay();
    });
});

// Initial render
renderTerms(awsTerms);
