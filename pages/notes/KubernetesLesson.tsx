
import MarkdownRenderer from "../../src/components/MarkdownRenderer";

const testMarkdown = String.raw`
# Kubernetes — Container Orchestration and Management

## Table of Contents

1. [Introduction to Kubernetes](#1-introduction-to-kubernetes)
2. [Why Do We Need Kubernetes?](#2-why-do-we-need-kubernetes)
3. [Understanding Container Orchestration](#3-understanding-container-orchestration)
4. [Kubernetes Architecture](#4-kubernetes-architecture)
5. [Nodes and Clusters](#5-nodes-and-clusters)
6. [Pods](#6-pods)
7. [Deployments](#7-deployments)
8. [ReplicaSets](#8-replicasets)
9. [Services](#9-services)
10. [Namespaces](#10-namespaces)
11. [ConfigMaps and Secrets](#11-configmaps-and-secrets)
12. [Storage in Kubernetes](#12-storage-in-kubernetes)
13. [Scaling Applications](#13-scaling-applications)
14. [Self-Healing and Rolling Updates](#14-self-healing-and-rolling-updates)
15. [Kubernetes Networking](#15-kubernetes-networking)
16. [Ingress](#16-ingress)
17. [kubectl Commands](#17-kubectl-commands)
18. [Kubernetes vs Docker](#18-kubernetes-vs-docker)
19. [Real-World Deployment Workflow](#19-real-world-deployment-workflow)
20. [Key Takeaways](#20-key-takeaways)
21. [Knowledge Check](#21-knowledge-check)

---

# Phase 1 — Understanding Kubernetes

## 1. Introduction to Kubernetes

In the previous lesson, we learned about Docker.

Docker allows developers to package applications and their dependencies into containers.

For example, imagine you have developed an application consisting of:

- React frontend.
- Node.js backend.
- PostgreSQL database.
- Redis caching service.

You can package each component into a Docker image and run it inside a container.

Everything works perfectly when you have only a few containers.

But what happens when your application grows?

Imagine your application now has:

- 20 backend containers.
- 10 frontend containers.
- 5 database-related containers.
- Multiple services running across different servers.

Now you have a new problem.

**Who will manage all these containers?**

You need something that can:

- Start containers automatically.
- Restart failed containers.
- Distribute containers across multiple servers.
- Increase or decrease the number of containers.
- Manage communication between services.
- Update applications without significant downtime.

This is where Kubernetes becomes useful.

### 1.1 What Is Kubernetes?

**Kubernetes (K8s) is an open-source container orchestration platform used to deploy, manage, scale, and maintain containerized applications.**

It automates many tasks involved in running containers across multiple machines.

Instead of manually managing every container, you describe the desired state of your application.

Kubernetes continuously works to maintain that desired state.

For example, you can tell Kubernetes:

"I want my backend application to have three running replicas."

Kubernetes will try to ensure that three replicas are available.

If one container crashes, Kubernetes can create a replacement.

### 1.2 Understanding the Basic Idea

Imagine you have a backend application.

You want three copies of it running to handle user requests.

Without orchestration, you might manually:

1. Start the first container.
2. Start the second container.
3. Start the third container.
4. Monitor their health.
5. Restart failed containers.
6. Configure communication between them.

With Kubernetes, you describe the desired number of replicas.

${"```"}text
                KUBERNETES
                    |
             Desired Replicas: 3
                    |
          +---------+---------+
          |         |         |
          v         v         v
       Backend   Backend   Backend
       Pod 1     Pod 2     Pod 3
          |         |         |
          +---------+---------+
                    |
              Application
${"```"}

Kubernetes manages the lifecycle of these application instances.

---

# Phase 2 — Why Do We Need Kubernetes?

## 2. The Problem Kubernetes Solves

Docker helps us run containers.

But running containers across many servers introduces additional challenges.

Let's understand them.

### 2.1 Container Management

Suppose you have 100 containers running across different machines.

You need to know:

- Which containers are running?
- Which containers have failed?
- Which machine has available resources?
- Where should a new container run?

Managing everything manually becomes difficult.

Kubernetes automates container scheduling and lifecycle management.

### 2.2 Scaling Applications

Imagine your application normally receives 1,000 requests per minute.

Suddenly, traffic increases to 50,000 requests per minute.

Your application needs additional instances to handle the load.

Kubernetes allows you to increase the number of application replicas.

For example:

${"```"}text
          NORMAL TRAFFIC

          Backend Replicas
          +------+------+
          |      |      |
          v      v      v
        Pod 1  Pod 2  Pod 3


          HIGH TRAFFIC

          Backend Replicas
          +------+------+------+------+
          |      |      |      |      |
          v      v      v      v      v
        Pod 1  Pod 2  Pod 3  Pod 4  Pod 5
${"```"}

This is called scaling.

### 2.3 Self-Healing

Imagine one of your application containers crashes.

Without orchestration, someone might need to manually restart it.

Kubernetes can detect that the desired number of replicas is no longer available and create a replacement.

### 2.4 Load Distribution

When multiple application instances are running, requests need to be distributed between them.

Kubernetes Services provide a stable networking endpoint for accessing application Pods.

### 2.5 Rolling Updates

Suppose you have deployed version 1 of your application.

Now you want to deploy version 2.

Stopping all the existing containers before starting the new ones could cause downtime.

Kubernetes supports rolling updates, allowing application instances to be replaced gradually.

### 2.6 Where Is Kubernetes Used?

- Large-scale web applications.
- Microservices architectures.
- Cloud-native applications.
- Distributed systems.
- Automated deployments.
- Applications requiring high availability.
- Systems that need automatic scaling.

---

# Phase 3 — Understanding Container Orchestration

## 3. What Is Container Orchestration?

Before diving into Kubernetes architecture, let's understand orchestration.

Container orchestration means automatically managing containers across one or more machines.

Think about an orchestra.

Different musicians play different instruments.

Someone needs to coordinate them so that everything works together.

Container orchestration works similarly.

Different containers perform different tasks, while an orchestration platform coordinates their execution.

### 3.1 What Does Kubernetes Manage?

Kubernetes provides capabilities such as:

**Scheduling**

Decides which worker node should run a Pod.

**Scaling**

Adjusts the number of application replicas.

**Self-Healing**

Replaces failed Pods when controlled by appropriate workload resources.

**Service Discovery**

Allows applications to discover and communicate with Services.

**Load Distribution**

Distributes network traffic across eligible application Pods.

**Rolling Updates**

Gradually replaces old application versions with new versions.

**Configuration Management**

Manages application configuration using resources such as ConfigMaps and Secrets.

### 3.2 Kubernetes Workflow

${"```"}text
              Developer
                  |
                  v
          Define Application
             (YAML File)
                  |
                  v
          Kubernetes API Server
                  |
                  v
          Desired State Stored
                  |
                  v
          Scheduler / Controllers
                  |
                  v
          Worker Nodes
                  |
                  v
          Containers Running
                  |
                  v
          Continuous Monitoring
                  |
          +-------+-------+
          |               |
          v               v
       Healthy         Failed
          |               |
          v               v
       Continue       Reconcile State
                      Create Replacement
${"```"}

The central idea is that Kubernetes continuously tries to make the actual state match the desired state.

---

# Phase 4 — Kubernetes Architecture

## 4. Understanding Kubernetes Architecture

A Kubernetes environment is called a cluster.

A cluster consists of multiple machines that work together to run containerized applications.

These machines are called Nodes.

Kubernetes architecture is broadly divided into two major parts:

1. Control Plane.
2. Worker Nodes.

### 4.1 Control Plane

The Control Plane manages the overall Kubernetes cluster.

It makes decisions about the cluster and maintains its desired state.

Important Control Plane components include:

- API Server.
- etcd.
- Scheduler.
- Controller Manager.
- Cloud Controller Manager (when applicable).

Let's understand each component.

### 4.2 API Server

The API Server is the main communication point of a Kubernetes cluster.

Whenever you execute a command such as:

${"```"}bash
kubectl get pods
${"```"}

The kubectl client communicates with the Kubernetes API Server.

The API Server receives API requests, validates them, and handles interactions with the cluster's state.

It is commonly referred to as the front end of the Control Plane.

### 4.3 etcd

etcd is a distributed key-value store used by Kubernetes to store cluster state and configuration data.

It stores information such as:

- Cluster configuration.
- Kubernetes objects.
- Desired application state.
- Metadata.

Think of etcd as the database that stores Kubernetes cluster state.

### 4.4 Scheduler

The Scheduler decides which Worker Node should run a newly created Pod that has not yet been assigned to a node.

It considers factors such as:

- Available resources.
- Scheduling constraints.
- Node selectors.
- Affinity and anti-affinity rules.
- Taints and tolerations.

For example, if a Pod needs 2 GB of available memory, the Scheduler must find an appropriate node that satisfies its requirements.

### 4.5 Controller Manager

The Controller Manager runs controllers that monitor the state of Kubernetes resources.

A controller continuously compares:

- Desired state.
- Actual state.

If these states are different, the controller takes action to reconcile them.

Example:

You want three backend replicas.

Only two are currently available.

A controller detects the difference and works to create another replica.

### 4.6 Cloud Controller Manager

In cloud environments, the Cloud Controller Manager integrates Kubernetes with the cloud provider.

Depending on the provider, it can manage:

- Cloud load balancers.
- Node information.
- Cloud networking.
- Storage-related integrations.

It is optional in environments that do not need cloud-provider integration.

### 4.7 Worker Node Components

Worker Nodes are the machines that run application workloads.

Important components include:

**Kubelet**

An agent running on each node.

It communicates with the API Server and makes sure the Pods assigned to that node are running as expected.

**Container Runtime**

Responsible for running containers.

Examples include:

- containerd.
- CRI-O.

**Kube-proxy**

A network component that commonly maintains Service networking rules on nodes.

Some Kubernetes networking implementations replace or do not use kube-proxy.

### 4.8 Complete Kubernetes Architecture

${"```"}text
                 KUBERNETES CLUSTER
                         |
          +--------------+--------------+
          |                             |
          v                             v
      CONTROL PLANE                 WORKER NODES
          |                             |
     +----+----+                  +-----+------+
     |         |                  |            |
     v         v                  v            v
 API Server   etcd             Kubelet     Kubelet
     |                           |            |
     +----+                      v            v
     |    |                 Container     Container
     v    v                  Runtime       Runtime
 Scheduler Controller           |            |
          Manager               v            v
                         +------------+ +------------+
                         |   Pods     | |    Pods    |
                         | Containers | | Containers |
                         +------------+ +------------+
${"```"}

### 4.9 How Do These Components Work Together?

Suppose you want to deploy an application with three replicas.

1. You create a Deployment YAML file.
2. You apply it using kubectl.
3. The API Server receives your request.
4. Kubernetes stores the desired state in etcd.
5. Controllers observe the new Deployment.
6. The Deployment controller creates a ReplicaSet.
7. The ReplicaSet creates the required Pods.
8. The Scheduler assigns unassigned Pods to Worker Nodes.
9. Kubelet on each selected node works with the container runtime to start the containers.
10. Kubernetes continues monitoring and reconciling the state.

---

# Phase 5 — Nodes and Clusters

## 5. Understanding Nodes and Clusters

### 5.1 What Is a Node?

A Node is a machine that participates in a Kubernetes cluster.

A node can be:

- A physical machine.
- A virtual machine.

Kubernetes has two broad node roles:

- Control Plane Node.
- Worker Node.

The Control Plane manages the cluster.

Worker Nodes run application workloads.

### 5.2 What Is a Cluster?

A Kubernetes cluster is a group of connected nodes managed by Kubernetes.

For example:

${"```"}text
              KUBERNETES CLUSTER
                      |
             +--------+--------+
             |                 |
             v                 v
        CONTROL PLANE      WORKER NODES
                               |
                     +---------+---------+
                     |         |         |
                     v         v         v
                   Node 1    Node 2    Node 3
                     |         |         |
                     v         v         v
                    Pods      Pods      Pods
${"```"}

### 5.3 Checking Cluster Nodes

Use:

${"```"}bash
kubectl get nodes
${"```"}

To get more information:

${"```"}bash
kubectl describe node node-name
${"```"}

The output includes information such as:

- Node status.
- CPU capacity.
- Memory capacity.
- Labels.
- Conditions.
- Running workloads.

---

# Phase 6 — Pods

## 6. Understanding Pods

Now we arrive at one of the most important concepts in Kubernetes.

**A Pod is the smallest deployable unit in Kubernetes.**

Kubernetes does not normally deploy individual containers directly.

Instead, containers are placed inside Pods.

### 6.1 What Is a Pod?

A Pod represents one or more containers that share certain resources.

Containers inside the same Pod share:

- Network namespace.
- Pod IP address.
- Port space.
- Configured shared storage volumes.

They can communicate with one another using localhost.

Most commonly, a Pod contains a single application container.

However, multiple tightly coupled containers can exist inside one Pod.

### 6.2 Understanding a Pod

Imagine you have a backend application.

You create a Pod containing your backend container.

${"```"}text
              KUBERNETES
                   |
                   v
                 POD
                   |
                   v
          +----------------+
          |                |
          | Backend        |
          | Container      |
          |                |
          +----------------+
                   |
                   v
             Application
${"```"}

### 6.3 Multiple Containers Inside a Pod

Sometimes two containers need to work closely together.

For example:

- Main application container.
- Logging sidecar container.

${"```"}text
                  POD
                   |
          +--------+--------+
          |                 |
          v                 v
       Main App          Sidecar
       Container         Container
          |                 |
          +--------+--------+
                   |
           Shared Resources
${"```"}

Both containers share the Pod's network namespace and can communicate through localhost.

### 6.4 Creating a Pod Using YAML

Kubernetes commonly uses YAML files to define resources.

Create a file named pod.yaml.

${"```"}yaml
apiVersion: v1

kind: Pod

metadata:
  name: my-first-pod

spec:
  containers:
    - name: nginx-container
      image: nginx:1.27
      ports:
        - containerPort: 80
${"```"}

Let's understand the structure.

**apiVersion**

Defines the Kubernetes API version.

**kind**

Specifies the resource type.

Here, it is a Pod.

**metadata**

Contains information such as the resource name and labels.

**spec**

Defines the desired configuration.

**containers**

Specifies the containers that should run inside the Pod.

**image**

Defines the container image.

**containerPort**

Documents the port the container is intended to listen on.

### 6.5 Creating the Pod

Run:

${"```"}bash
kubectl apply -f pod.yaml
${"```"}

Check Pods:

${"```"}bash
kubectl get pods
${"```"}

Get detailed information:

${"```"}bash
kubectl describe pod my-first-pod
${"```"}

View logs:

${"```"}bash
kubectl logs my-first-pod
${"```"}

Delete the Pod:

${"```"}bash
kubectl delete pod my-first-pod
${"```"}

### 6.6 Important: Why Not Create Pods Manually?

You can create Pods directly, but in real applications, you generally use higher-level workload resources such as Deployments.

Why?

If you manually create a Pod and it crashes, Kubernetes does not automatically recreate that standalone Pod.

A Deployment or another suitable controller can maintain the desired number of Pods.

---

# Phase 7 — Deployments

## 7. Understanding Deployments

Creating individual Pods is not enough for production applications.

You need a way to:

- Maintain multiple replicas.
- Update application versions.
- Replace failed Pods.
- Roll back deployments.

Kubernetes provides Deployments for managing stateless application workloads.

### 7.1 What Is a Deployment?

A Deployment is a Kubernetes resource that manages ReplicaSets and ensures that the desired number of Pods are running.

For example, you can define:

"I want five instances of my backend application."

The Deployment manages the resources needed to maintain that desired state.

### 7.2 Understanding Deployment Architecture

${"```"}text
              DEPLOYMENT
                  |
                  v
              REPLICASET
                  |
          +-------+-------+
          |       |       |
          v       v       v
        Pod 1   Pod 2   Pod 3
          |       |       |
          v       v       v
       Backend Backend Backend
       Container Container Container
${"```"}

A Deployment manages a ReplicaSet.

The ReplicaSet maintains the desired number of matching Pods.

### 7.3 Creating a Deployment

Create deployment.yaml.

${"```"}yaml
apiVersion: apps/v1

kind: Deployment

metadata:
  name: backend-deployment

spec:
  replicas: 3

  selector:
    matchLabels:
      app: backend

  template:
    metadata:
      labels:
        app: backend

    spec:
      containers:
        - name: backend-container
          image: nginx:1.27
          ports:
            - containerPort: 80
${"```"}

Let's understand the important fields.

**replicas: 3**

Requests three Pods.

**selector**

Defines how the Deployment identifies the Pods it manages.

**template**

Defines the Pod template used to create new Pods.

**labels**

Assigns the label app: backend to the Pods.

### 7.4 Deploying the Application

${"```"}bash
kubectl apply -f deployment.yaml
${"```"}

Check the Deployment:

${"```"}bash
kubectl get deployments
${"```"}

Check Pods:

${"```"}bash
kubectl get pods
${"```"}

You should see three Pods created by the Deployment.

### 7.5 What Happens If a Pod Crashes?

Imagine one Pod crashes.

Initially:

${"```"}text
Deployment
    |
ReplicaSet
    |
+---+---+---+
|   |   |   |
Pod Pod Pod
 1   2   3
${"```"}

One Pod becomes unavailable.

The ReplicaSet detects that only two matching Pods are available.

It creates another Pod to maintain the desired count.

${"```"}text
Deployment
    |
ReplicaSet
    |
+---+---+---+
|   |   |   |
Pod Pod Pod
 1   2   4
${"```"}

This is an example of Kubernetes self-healing through reconciliation.

---

# Phase 8 — ReplicaSets

## 8. Understanding ReplicaSets

A ReplicaSet ensures that a specified number of matching Pod replicas are running.

Its main responsibility is maintaining the desired number of Pods.

### 8.1 Why Do We Need ReplicaSets?

Imagine you have a backend application.

You want three instances running.

But one Pod crashes.

A ReplicaSet detects that the actual number of matching Pods is lower than the desired number.

It creates a replacement.

### 8.2 ReplicaSet Architecture

${"```"}text
           DESIRED REPLICAS: 3
                    |
                    v
                ReplicaSet
                    |
          +---------+---------+
          |         |         |
          v         v         v
        Pod 1     Pod 2     Pod 3
${"```"}

### 8.3 Deployment vs ReplicaSet

| Feature | Deployment | ReplicaSet |
|---|---|---|
| Main purpose | Manage application rollouts | Maintain Pod replicas |
| Creates/manages | ReplicaSets | Pods |
| Scaling | Supports scaling | Supports replica management |
| Rolling updates | Yes | No independent rollout strategy |
| Rollback | Supports rollout history | Not its primary responsibility |

In normal application development, you generally manage Deployments rather than creating ReplicaSets directly.

---

# Phase 9 — Services

## 9. Understanding Kubernetes Services

Imagine you have a Deployment with three backend Pods.

Each Pod has its own IP address.

But Pods are temporary.

If a Pod crashes and gets replaced, the replacement can receive a different IP address.

So how can other applications communicate with your backend reliably?

You need a stable endpoint.

This is where Kubernetes Services become useful.

### 9.1 What Is a Service?

A Service is a Kubernetes resource that provides a stable network endpoint for accessing a group of Pods.

It uses selectors to identify matching Pods.

Instead of connecting directly to individual Pod IP addresses, clients communicate with the Service.

### 9.2 How Does a Service Work?

${"```"}text
                 CLIENT
                    |
                    v
              KUBERNETES
                SERVICE
                    |
          +---------+---------+
          |         |         |
          v         v         v
        Pod 1     Pod 2     Pod 3
          |         |         |
          v         v         v
       Backend   Backend   Backend
${"```"}

The Service provides a stable endpoint and distributes traffic across eligible endpoints according to the cluster's networking implementation.

### 9.3 Types of Kubernetes Services

Kubernetes supports several Service types.

1. ClusterIP.
2. NodePort.
3. LoadBalancer.
4. ExternalName.

### 9.4 ClusterIP

ClusterIP is the default Service type.

It exposes an application through an internal cluster IP.

Other workloads inside the cluster can communicate with it.

Example:

${"```"}yaml
apiVersion: v1

kind: Service

metadata:
  name: backend-service

spec:
  type: ClusterIP

  selector:
    app: backend

  ports:
    - port: 80
      targetPort: 3000
${"```"}

Here:

- port is the Service port.
- targetPort is the destination port on the Pod.

### 9.5 NodePort

NodePort exposes a Service through a port on each eligible node.

Example:

${"```"}yaml
apiVersion: v1

kind: Service

metadata:
  name: backend-nodeport

spec:
  type: NodePort

  selector:
    app: backend

  ports:
    - port: 80
      targetPort: 3000
      nodePort: 30080
${"```"}

You can access the Service using:

${"```"}text
NODE_IP:30080
${"```"}

The default NodePort allocation range is commonly 30000–32767.

### 9.6 LoadBalancer

LoadBalancer requests an externally accessible load balancer through a supported infrastructure provider or implementation.

Example:

${"```"}yaml
apiVersion: v1

kind: Service

metadata:
  name: backend-loadbalancer

spec:
  type: LoadBalancer

  selector:
    app: backend

  ports:
    - port: 80
      targetPort: 3000
${"```"}

In a supported cloud environment, a cloud load balancer can be provisioned.

On a local cluster, additional infrastructure may be required.

### 9.7 ExternalName

ExternalName maps a Service name to an external DNS name.

Example:

${"```"}yaml
apiVersion: v1

kind: Service

metadata:
  name: external-database

spec:
  type: ExternalName

  externalName: database.example.com
${"```"}

It does not create a proxy or load balancer. It provides a DNS alias through Kubernetes service discovery.

### 9.8 Comparing Service Types

| Type | Accessibility | Common Use |
|---|---|---|
| ClusterIP | Inside cluster | Internal services |
| NodePort | Through node IP and port | Basic external access |
| LoadBalancer | Through external load balancer | Public application access |
| ExternalName | DNS alias | External services |

---

# Phase 10 — Namespaces

## 10. Understanding Namespaces

Imagine you have one Kubernetes cluster used by three teams:

- Development Team.
- Testing Team.
- Production Team.

You want to logically separate their resources.

Kubernetes provides Namespaces for this purpose.

### 10.1 What Is a Namespace?

A Namespace is a logical partition inside a Kubernetes cluster.

It allows you to organize and isolate namespaced resources.

For example:

${"```"}text
              KUBERNETES CLUSTER
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
       Default       Dev        Production
          |           |           |
        Pods        Pods        Pods
        Services    Services    Services
        Deployments Deployments Deployments
${"```"}

### 10.2 Creating a Namespace

${"```"}bash
kubectl create namespace development
${"```"}

Check namespaces:

${"```"}bash
kubectl get namespaces
${"```"}

Deploy an application inside a namespace:

${"```"}bash
kubectl apply -f deployment.yaml -n development
${"```"}

View Pods in that namespace:

${"```"}bash
kubectl get pods -n development
${"```"}

### 10.3 Why Are Namespaces Useful?

- Organize resources.
- Separate development and production workloads.
- Apply resource quotas.
- Apply access-control policies.
- Avoid naming conflicts between different teams.

Important: Namespaces provide logical organization, but they are not by themselves a complete security boundary.

---

# Phase 11 — ConfigMaps and Secrets

## 11. Managing Application Configuration

Applications often need configuration values.

For example:

- Database hostname.
- API endpoint.
- Application mode.
- Database username.
- Database password.

Hardcoding these values inside the application image is not a good practice.

Kubernetes provides ConfigMaps and Secrets to manage configuration separately.

### 11.1 ConfigMaps

A ConfigMap stores non-confidential configuration data as key-value pairs.

Example:

${"```"}yaml
apiVersion: v1

kind: ConfigMap

metadata:
  name: app-config

data:
  APP_MODE: production
  API_URL: https://api.example.com
${"```"}

You can reference these values from a Pod.

${"```"}yaml
apiVersion: v1

kind: Pod

metadata:
  name: config-demo

spec:
  containers:
    - name: app
      image: nginx

      envFrom:
        - configMapRef:
            name: app-config
${"```"}

The environment variables become available inside the container.

### 11.2 Secrets

A Secret stores sensitive configuration data such as:

- Passwords.
- Tokens.
- Credentials.
- Certificates.

Example:

${"```"}yaml
apiVersion: v1

kind: Secret

metadata:
  name: database-secret

type: Opaque

stringData:
  DB_USERNAME: admin
  DB_PASSWORD: my-password
${"```"}

A Pod can reference the Secret:

${"```"}yaml
apiVersion: v1

kind: Pod

metadata:
  name: database-client

spec:
  containers:
    - name: app
      image: nginx

      envFrom:
        - secretRef:
            name: database-secret
${"```"}

### 11.3 ConfigMap vs Secret

| Feature | ConfigMap | Secret |
|---|---|---|
| Purpose | Non-sensitive configuration | Sensitive configuration |
| Examples | API URL, app mode | Password, token |
| Storage | Kubernetes API data | Kubernetes API data |
| Encoding | Ordinary configuration values | Data is commonly base64 encoded |
| Security | Not intended for confidential data | Supports sensitive-data handling |

Important: Base64 encoding is not encryption.

Secrets are not automatically secure merely because they are stored as Kubernetes Secret objects.

Production environments should configure appropriate encryption at rest, access controls, and secret-management practices.

---

# Phase 12 — Storage in Kubernetes

## 12. Understanding Kubernetes Storage

Containers are generally designed to be replaceable.

A Pod can disappear and be recreated.

But what happens to data?

Imagine you are running a PostgreSQL database inside Kubernetes.

You cannot rely on the temporary filesystem of a container to preserve database records.

Kubernetes provides storage resources to solve this problem.

### 12.1 PersistentVolume (PV)

A PersistentVolume is a storage resource available to a Kubernetes cluster.

It represents storage that can be provisioned by an administrator or dynamically through a storage provisioner.

### 12.2 PersistentVolumeClaim (PVC)

A PersistentVolumeClaim is a request for storage made by a user or application.

It specifies requirements such as:

- Storage capacity.
- Access mode.
- Storage class.

### 12.3 Storage Architecture

${"```"}text
                APPLICATION POD
                       |
                       v
             PersistentVolumeClaim
                       |
                       v
                PersistentVolume
                       |
                       v
               Actual Storage
                       |
                       v
                 Database Data
${"```"}

### 12.4 Creating a PersistentVolumeClaim

${"```"}yaml
apiVersion: v1

kind: PersistentVolumeClaim

metadata:
  name: database-storage

spec:
  accessModes:
    - ReadWriteOnce

  resources:
    requests:
      storage: 5Gi
${"```"}

This requests 5 GiB of storage.

Whether it binds successfully depends on the cluster's available storage configuration and provisioner.

### 12.5 Understanding Access Modes

| Access Mode | Meaning |
|---|---|
| ReadWriteOnce | Read-write mounting from one node |
| ReadOnlyMany | Read-only mounting from multiple nodes |
| ReadWriteMany | Read-write mounting from multiple nodes |
| ReadWriteOncePod | Read-write mounting by one Pod |

Actual support depends on the storage backend.

### 12.6 Why Is Persistent Storage Important?

It allows applications to preserve data even when Pods are replaced.

However, data durability and availability also depend on the underlying storage system and its backup strategy.

---

# Phase 13 — Scaling Applications

## 13. Understanding Scaling in Kubernetes

Suppose your application is receiving more traffic.

One backend Pod is no longer enough.

You need more application instances.

Kubernetes allows you to scale Deployments.

### 13.1 Manual Scaling

Suppose your Deployment currently has three replicas.

You want five.

Run:

${"```"}bash
kubectl scale deployment backend-deployment --replicas=5
${"```"}

Check the Pods:

${"```"}bash
kubectl get pods
${"```"}

Kubernetes works to maintain five replicas.

### 13.2 Automatic Scaling

What if you want Kubernetes to scale the application automatically based on resource usage?

Kubernetes provides the Horizontal Pod Autoscaler (HPA).

It can automatically adjust the number of Pod replicas based on metrics.

For example, you can configure scaling based on CPU utilization.

### 13.3 Understanding HPA

${"```"}text
              APPLICATION
                   |
                   v
             Monitor Metrics
                   |
                   v
          Horizontal Pod Autoscaler
                   |
          +--------+--------+
          |                 |
          v                 v
       Low Load           High Load
          |                 |
          v                 v
      Fewer Pods         More Pods
${"```"}

### 13.4 Example HPA Configuration

${"```"}yaml
apiVersion: autoscaling/v2

kind: HorizontalPodAutoscaler

metadata:
  name: backend-hpa

spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: backend-deployment

  minReplicas: 2
  maxReplicas: 10

  metrics:
    - type: Resource

      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 60
${"```"}

This configuration tells Kubernetes:

- Keep at least two replicas.
- Allow scaling up to ten replicas.
- Aim for an average CPU utilization of 60%.

For CPU-based HPA to work, resource requests must be configured on the relevant containers, and a suitable metrics provider must be available.

### 13.5 Vertical vs Horizontal Scaling

**Horizontal Scaling**

Adds or removes application instances.

${"```"}text
      2 Pods  --->  5 Pods
${"```"}

**Vertical Scaling**

Increases or decreases the resources allocated to an existing application instance.

${"```"}text
      1 CPU / 1 GB RAM
              |
              v
      2 CPU / 4 GB RAM
${"```"}

Kubernetes supports both approaches through different mechanisms.

---

# Phase 14 — Self-Healing and Rolling Updates

## 14. Self-Healing in Kubernetes

One of Kubernetes' most important features is its ability to maintain the desired state of applications.

### 14.1 What Is Self-Healing?

Self-healing means Kubernetes can automatically respond to certain failures.

For example:

- Restart containers when their configured restart policy requires it.
- Replace failed Pods managed by a Deployment.
- Reschedule workloads when a node becomes unavailable, subject to controller behavior and available resources.

### 14.2 Example

You want three replicas.

One Pod crashes.

${"```"}text
       BEFORE FAILURE

       Pod 1  Pod 2  Pod 3


       AFTER FAILURE

       Pod 1  Pod 2  Failed


       KUBERNETES RECONCILES STATE

       Pod 1  Pod 2  Pod 4
${"```"}

The Deployment's ReplicaSet works to restore the desired number of Pods.

### 14.3 Health Probes

Kubernetes uses probes to understand the health of containers.

Three important probes are:

**Liveness Probe**

Checks whether a container should be restarted.

**Readiness Probe**

Checks whether a container is ready to receive traffic.

**Startup Probe**

Checks whether an application has successfully started.

Example:

${"```"}yaml
apiVersion: v1

kind: Pod

metadata:
  name: health-demo

spec:
  containers:
    - name: app
      image: nginx

      ports:
        - containerPort: 80

      livenessProbe:
        httpGet:
          path: /
          port: 80
        initialDelaySeconds: 5
        periodSeconds: 10

      readinessProbe:
        httpGet:
          path: /
          port: 80
        initialDelaySeconds: 5
        periodSeconds: 5
${"```"}

These probes allow Kubernetes to make decisions based on application health and readiness.

### 14.4 Rolling Updates

Suppose your application currently uses:

${"```"}text
nginx:1.27
${"```"}

Now you want to deploy:

${"```"}text
nginx:1.28
${"```"}

Instead of replacing every Pod simultaneously, Kubernetes can gradually replace old Pods with new ones.

${"```"}text
        OLD VERSION

        Pod 1   Pod 2   Pod 3
        v1.27   v1.27   v1.27

              |
              v

        ROLLING UPDATE

        Pod 1   Pod 2   Pod 3
        v1.28   v1.27   v1.27

              |
              v

        NEW VERSION

        Pod 1   Pod 2   Pod 3
        v1.28   v1.28   v1.28
${"```"}

The exact rollout behavior depends on the Deployment strategy and its settings.

### 14.5 Updating an Application

Update the image:

${"```"}bash
kubectl set image deployment/backend-deployment nginx=nginx:1.28
${"```"}

Check rollout status:

${"```"}bash
kubectl rollout status deployment/backend-deployment
${"```"}

View rollout history:

${"```"}bash
kubectl rollout history deployment/backend-deployment
${"```"}

Rollback:

${"```"}bash
kubectl rollout undo deployment/backend-deployment
${"```"}

---

# Phase 15 — Kubernetes Networking

## 15. Understanding Kubernetes Networking

Networking is an important part of Kubernetes.

Applications need to communicate:

- Between containers in a Pod.
- Between different Pods.
- Between Services.
- Between external clients and applications.

Kubernetes provides a networking model that allows Pods to communicate across the cluster.

### 15.1 Pod Networking

Each Pod receives its own IP address within the cluster's networking environment.

Pods can communicate with other Pods using their IP addresses, subject to network policies and the networking implementation.

### 15.2 Service Networking

Because Pods are temporary, applications generally communicate through Services instead of relying on Pod IP addresses.

### 15.3 DNS in Kubernetes

Kubernetes commonly provides internal DNS through CoreDNS.

This allows services to discover one another using names.

For example, a backend Pod can communicate with:

${"```"}text
http://database-service
${"```"}

Instead of remembering the database Pod's IP address.

### 15.4 Network Architecture

${"```"}text
                 EXTERNAL CLIENT
                        |
                        v
                    SERVICE
                        |
                 +------+------+
                 |             |
                 v             v
               Pod 1         Pod 2
                 |             |
                 +------+------+
                        |
                 Internal Network
                        |
                        v
                Database Service
                        |
                        v
                   Database Pod
${"```"}

### 15.5 Network Policies

NetworkPolicies allow administrators to control which network connections are allowed between Pods and other endpoints.

For example, you may want:

- Frontend to communicate with Backend.
- Backend to communicate with Database.
- Frontend to be blocked from directly accessing Database.

NetworkPolicy enforcement requires a networking implementation that supports it.

---

# Phase 16 — Ingress

## 16. Understanding Ingress

Suppose your Kubernetes cluster hosts multiple applications.

You want users to access them using normal domain names.

For example:

- example.com
- api.example.com
- admin.example.com

You need a way to route external HTTP and HTTPS traffic to the correct Services.

Kubernetes provides an Ingress resource for defining HTTP and HTTPS routing rules.

### 16.1 What Is Ingress?

Ingress is an API resource that defines rules for routing external HTTP and HTTPS traffic to Services inside a Kubernetes cluster.

An Ingress resource requires an Ingress Controller to implement those rules.

### 16.2 How Does Ingress Work?

${"```"}text
                INTERNET
                    |
                    v
              Ingress Controller
                    |
             +------+------+
             |      |      |
             v      v      v
          Service Service Service
             A      B      C
             |      |      |
             v      v      v
          Frontend Backend Admin
${"```"}

### 16.3 Example Ingress Configuration

${"```"}yaml
apiVersion: networking.k8s.io/v1

kind: Ingress

metadata:
  name: app-ingress

spec:
  rules:
    - host: example.com

      http:
        paths:
          - path: /
            pathType: Prefix

            backend:
              service:
                name: frontend-service
                port:
                  number: 80

    - host: api.example.com

      http:
        paths:
          - path: /

            pathType: Prefix

            backend:
              service:
                name: backend-service
                port:
                  number: 80
${"```"}

This configuration routes:

- example.com to frontend-service.
- api.example.com to backend-service.

Remember that creating an Ingress resource alone does not make it work.

You must install and configure an appropriate Ingress Controller and arrange external access to it.

### 16.4 Ingress vs Service

| Feature | Service | Ingress |
|---|---|---|
| Purpose | Exposes a group of Pods | Routes HTTP/HTTPS traffic |
| Internal communication | Yes | Not its primary purpose |
| Stable endpoint | Yes | Uses an Ingress Controller |
| Host-based routing | Not its main function | Yes |
| Path-based routing | Not its main function | Yes |
| External access | Depends on Service type | Requires controller and external connectivity |

---

# Phase 17 — kubectl Commands

## 17. Essential Kubernetes Commands

kubectl is the command-line tool used to communicate with the Kubernetes API Server.

Let's understand the commands you will frequently use.

### 17.1 Cluster Commands

${"```"}bash
# Check Kubernetes version
kubectl version

# View cluster information
kubectl cluster-info

# List all nodes
kubectl get nodes

# Describe a node
kubectl describe node node-name
${"```"}

### 17.2 Pod Commands

${"```"}bash
# List Pods
kubectl get pods

# List Pods in all namespaces
kubectl get pods -A

# Get detailed Pod information
kubectl describe pod pod-name

# View Pod logs
kubectl logs pod-name

# Execute command inside a Pod
kubectl exec -it pod-name -- sh

# Delete a Pod
kubectl delete pod pod-name
${"```"}

### 17.3 Deployment Commands

${"```"}bash
# List Deployments
kubectl get deployments

# Create or update a Deployment
kubectl apply -f deployment.yaml

# Scale a Deployment
kubectl scale deployment app --replicas=5

# Check rollout status
kubectl rollout status deployment/app

# Rollback a Deployment
kubectl rollout undo deployment/app

# Delete a Deployment
kubectl delete deployment app
${"```"}

### 17.4 Service Commands

${"```"}bash
# List Services
kubectl get services

# Describe a Service
kubectl describe service service-name

# List endpoints
kubectl get endpoints

# List EndpointSlices
kubectl get endpointslices
${"```"}

### 17.5 YAML and Debugging Commands

${"```"}bash
# Apply configuration
kubectl apply -f file.yaml

# Delete resources defined in a file
kubectl delete -f file.yaml

# Preview changes
kubectl diff -f file.yaml

# Show resource YAML
kubectl get pod pod-name -o yaml

# View recent cluster events
kubectl get events --sort-by=.metadata.creationTimestamp

# Show resource usage
kubectl top pods
${"```"}

The kubectl top command requires a suitable metrics provider, commonly Metrics Server.

---

# Phase 18 — Kubernetes vs Docker

## 18. Understanding Docker and Kubernetes Together

A common beginner question is:

"If Docker can run containers, why do we need Kubernetes?"

The answer is that they address different responsibilities.

Docker provides tools for building and running containers.

Kubernetes orchestrates containerized applications across a cluster of machines.

### 18.1 Docker's Responsibility

Docker is commonly used for:

- Building container images.
- Running containers.
- Managing container images.
- Local container development.
- Container networking and storage.

### 18.2 Kubernetes' Responsibility

Kubernetes is used for:

- Managing application workloads.
- Scheduling Pods.
- Scaling applications.
- Managing Services.
- Self-healing.
- Rolling updates.
- Cluster-level orchestration.

### 18.3 Docker vs Kubernetes

| Feature | Docker | Kubernetes |
|---|---|---|
| Main purpose | Container development and execution | Container orchestration |
| Builds images | Yes | Not natively its main responsibility |
| Runs containers | Yes | Through a container runtime |
| Cluster management | Not its primary purpose | Yes |
| Automatic scaling | Not its main orchestration feature | Yes |
| Self-healing workloads | Limited to its own tools | Yes |
| Service discovery | Docker networking | Kubernetes Services and DNS |
| Multi-machine orchestration | Requires additional tooling | Core capability |

### 18.4 Do We Need Docker to Use Kubernetes?

No.

This is an important distinction.

Kubernetes does not require Docker Engine specifically.

Modern Kubernetes uses the Container Runtime Interface (CRI) to communicate with compatible container runtimes.

Common runtimes include:

- containerd.
- CRI-O.

You can still build images using Docker and run those images in Kubernetes through a compatible runtime.

The image format is not the same thing as the runtime.

---

# Phase 19 — Real-World Deployment Workflow

## 19. Deploying an Application Using Kubernetes

Let's put everything together.

Imagine you have built a Node.js backend application.

You want to deploy it to Kubernetes.

### 19.1 Step 1: Build a Docker Image

First, create a Docker image.

${"```"}bash
docker build -t my-backend:v1 .
${"```"}

### 19.2 Step 2: Push the Image to a Registry

${"```"}bash
docker tag my-backend:v1 username/my-backend:v1

docker push username/my-backend:v1
${"```"}

### 19.3 Step 3: Create a Deployment

Create deployment.yaml.

${"```"}yaml
apiVersion: apps/v1

kind: Deployment

metadata:
  name: backend

spec:
  replicas: 3

  selector:
    matchLabels:
      app: backend

  template:
    metadata:
      labels:
        app: backend

    spec:
      containers:
        - name: backend
          image: username/my-backend:v1

          ports:
            - containerPort: 3000

          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"

            limits:
              cpu: "500m"
              memory: "512Mi"
${"```"}

### 19.4 Step 4: Apply the Deployment

${"```"}bash
kubectl apply -f deployment.yaml
${"```"}

### 19.5 Step 5: Create a Service

Create service.yaml.

${"```"}yaml
apiVersion: v1

kind: Service

metadata:
  name: backend-service

spec:
  type: ClusterIP

  selector:
    app: backend

  ports:
    - port: 80
      targetPort: 3000
${"```"}

Apply it:

${"```"}bash
kubectl apply -f service.yaml
${"```"}

### 19.6 Step 6: Verify the Application

${"```"}bash
kubectl get deployments

kubectl get pods

kubectl get services
${"```"}

Your backend now runs as three Pod replicas and is accessible through the internal Service.

### 19.7 Complete Workflow

${"```"}text
             DEVELOPER
                 |
                 v
            SOURCE CODE
                 |
                 v
            DOCKERFILE
                 |
                 v
           DOCKER IMAGE
                 |
                 v
           IMAGE REGISTRY
                 |
                 v
         KUBERNETES CLUSTER
                 |
                 v
             DEPLOYMENT
                 |
                 v
             REPLICASET
                 |
          +------+------+ 
          |      |      |
          v      v      v
        POD 1  POD 2  POD 3
          |      |      |
          +------+------+
                 |
                 v
              SERVICE
                 |
                 v
            APPLICATION
${"```"}

---

# Phase 20 — Key Takeaways

## 20. Important Concepts to Remember

1. **Kubernetes:** An open-source container orchestration platform.
2. **Cluster:** A collection of machines managed by Kubernetes.
3. **Node:** A physical or virtual machine participating in a cluster.
4. **Control Plane:** Manages cluster operations and desired state.
5. **API Server:** Main entry point for Kubernetes API requests.
6. **etcd:** Stores Kubernetes cluster state.
7. **Scheduler:** Assigns Pods to suitable nodes.
8. **Controller Manager:** Runs controllers that reconcile actual and desired state.
9. **Kubelet:** Node agent that manages assigned Pods.
10. **Pod:** Smallest deployable unit in Kubernetes.
11. **Deployment:** Manages application rollouts and ReplicaSets.
12. **ReplicaSet:** Maintains the desired number of matching Pods.
13. **Service:** Provides a stable endpoint for accessing Pods.
14. **Namespace:** Logically separates resources.
15. **ConfigMap:** Stores non-sensitive configuration.
16. **Secret:** Stores sensitive configuration data.
17. **PersistentVolume:** Represents persistent storage.
18. **PersistentVolumeClaim:** Requests persistent storage.
19. **HPA:** Automatically adjusts Pod replicas based on metrics.
20. **Ingress:** Defines external HTTP/HTTPS routing rules.

### 20.1 Remember the Relationship Between Resources

${"```"}text
                KUBERNETES CLUSTER
                         |
                         v
                     DEPLOYMENT
                         |
                         v
                     REPLICASET
                         |
               +---------+---------+
               |         |         |
               v         v         v
             POD 1     POD 2     POD 3
               |         |         |
               +---------+---------+
                         |
                         v
                      SERVICE
                         |
                         v
                    APPLICATION
${"```"}

This is one of the most important relationships to understand when learning Kubernetes.

---

# Phase 21 — Knowledge Check

## 21. Test Your Understanding

Try answering these questions without looking at the explanations above.

### Question 1

What is the main purpose of Kubernetes?

- A. Writing programming languages.
- B. Managing and orchestrating containerized applications.
- C. Designing websites.
- D. Creating databases.

**Answer:** B. Managing and orchestrating containerized applications.

### Question 2

What is the smallest deployable unit in Kubernetes?

- A. Container.
- B. Node.
- C. Pod.
- D. Cluster.

**Answer:** C. Pod.

### Question 3

Which component stores Kubernetes cluster state?

- A. Scheduler.
- B. etcd.
- C. Kubelet.
- D. Service.

**Answer:** B. etcd.

### Question 4

Which component decides which Worker Node should run an unassigned Pod?

- A. Scheduler.
- B. API Server.
- C. ReplicaSet.
- D. Container Runtime.

**Answer:** A. Scheduler.

### Question 5

What is the primary purpose of a Deployment?

- A. Store application passwords.
- B. Manage application rollouts and ReplicaSets.
- C. Provide database storage.
- D. Create external DNS records.

**Answer:** B. Manage application rollouts and ReplicaSets.

### Question 6

Why do we use a Kubernetes Service?

- A. To build Docker images.
- B. To provide a stable network endpoint for Pods.
- C. To install operating systems.
- D. To create source code.

**Answer:** B. To provide a stable network endpoint for Pods.

### Question 7

What does a ReplicaSet maintain?

- A. Number of nodes.
- B. Number of matching Pod replicas.
- C. Number of Docker images.
- D. Number of namespaces.

**Answer:** B. Number of matching Pod replicas.

### Question 8

Which Kubernetes resource is used for non-sensitive application configuration?

- A. Secret.
- B. ConfigMap.
- C. ReplicaSet.
- D. Ingress.

**Answer:** B. ConfigMap.

### Question 9

What is the purpose of Horizontal Pod Autoscaler?

- A. Increase disk storage.
- B. Automatically adjust the number of Pod replicas.
- C. Change the operating system.
- D. Create Docker images.

**Answer:** B. Automatically adjust the number of Pod replicas.

### Question 10

Does Kubernetes require Docker Engine to run containers?

**Answer:** No. Kubernetes uses the Container Runtime Interface and supports compatible runtimes such as containerd and CRI-O.

### Question 11

What is the difference between a Pod and a Node?

**Answer:** A Node is a physical or virtual machine in the cluster, while a Pod is the smallest deployable Kubernetes unit that runs on a Node.

### Question 12

What happens when a Pod managed by a Deployment fails?

**Answer:** Its ReplicaSet detects that the desired number of Pods is not available and works to create a replacement.

---

## Final Thought

Docker solved an important problem in software development: packaging applications with their dependencies so they can run consistently across environments.

But when applications grow and involve hundreds or thousands of containers, manually managing those containers becomes difficult.

Kubernetes takes container management to another level.

It allows developers to describe how applications should run and automatically manages scheduling, scaling, networking, health checks, and application updates.

Remember the relationship:

**Docker helps build and run containers. Kubernetes helps manage containerized applications at scale.**

Once you understand Pods, Deployments, ReplicaSets, Services, Nodes, and the Control Plane, you have the foundation needed to understand modern cloud-native infrastructure.
`;

function KubernetesLesson() {
  return <MarkdownRenderer content={testMarkdown} />;
}

export default KubernetesLesson;
