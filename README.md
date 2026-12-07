# PulseWatch 🚀

### API Monitoring & Incident Management Platform

PulseWatch is a full-stack API monitoring and incident management platform designed to help developers monitor the availability, performance, and reliability of their APIs.

It automatically performs periodic health checks on registered API endpoints, tracks uptime and response times, detects service disruptions, and manages incidents to provide better visibility into API health.

## 📌 Problem Statement

Developers often face difficulties in tracking the availability and performance of their APIs.

They may not immediately know when an API goes down, starts responding slowly, or experiences unexpected errors.

Without an automated monitoring system, identifying service disruptions and tracking their duration becomes difficult.

PulseWatch aims to solve this problem by providing a centralized platform for automated API monitoring, incident tracking, and service availability analytics.

## 💡 Project Overview

PulseWatch allows users to register their API endpoints and monitor them automatically at configurable time intervals.

The platform periodically sends HTTP requests to registered endpoints, collects response information, and stores monitoring results.

When an API experiences consecutive failures, PulseWatch automatically creates an incident. Once the API recovers, the incident is resolved and the user is notified.

## ✨ Core Features

- **API Health Monitoring:** Automatically check registered API endpoints at configurable time intervals.
- **Uptime & Downtime Tracking:** Track API availability and identify service disruptions.
- **Response Time Monitoring:** Measure and store API response times to identify slow-performing endpoints.
- **Incident Management:** Automatically create incidents after consecutive failed health checks and resolve them when the API recovers.
- **User Notifications:** Notify users about service failures and incident resolutions.
- **Monitoring Dashboard:** Provide a centralized dashboard to view API health, uptime statistics, response times, and incident history.
- **Monitor Management:** Allow users to register, update, pause, and delete API monitors.
- **Public Status Pages:** Provide shareable pages displaying the availability of monitored services.

## 🛠️ Technology Stack

### Frontend

- **React.js:** Used to build the interactive user interface and monitoring dashboard.

### Backend

- **Node.js:** JavaScript runtime environment used to execute backend code.
- **Express.js:** Web framework used to build REST APIs, handle HTTP requests, and implement backend business logic.

### Database

- **MongoDB:** NoSQL database used to store user information, registered monitors, health check results, and incident records.

### Background Job Processing

- **Redis:** In-memory data store used by the job queue system to manage background job data.
- **BullMQ:** Node.js job queue library used to schedule, manage, and process background monitoring jobs.
- **Scheduler:** Responsible for determining when API health checks should be triggered and adding corresponding jobs to the queue.
- **Worker:** Processes queued jobs by sending HTTP requests to monitored API endpoints and recording their results.

## ⚙️ How PulseWatch Works

1. A user creates an account and registers an API endpoint.
2. The monitoring scheduler schedules recurring health check jobs.
3. BullMQ manages the monitoring jobs through Redis.
4. Background workers process these jobs and send HTTP requests to the registered APIs.
5. The response status, response time, and check timestamp are stored in MongoDB.
6. If an API experiences consecutive failures, an incident is automatically created.
7. When the API recovers, the incident is resolved.
8. The dashboard displays monitoring statistics and incident history, and users receive notifications about service disruptions.

## 🎯 Learning Objectives

This project is also intended to strengthen practical software engineering skills through hands-on implementation.

Key learning areas include:

- Full-stack application development using MERN.
- REST API design and implementation.
- Authentication and authorization.
- MongoDB schema design and aggregation.
- Background job processing and scheduling.
- Redis and BullMQ integration.
- Asynchronous programming and concurrency.
- Error handling and fault tolerance.
- Application security and API protection.
- Automated testing and debugging.
- Deployment and CI/CD.
- System design and scalability fundamentals.

## 🔮 Future Enhancements

- Email notifications and configurable alert preferences.
- Advanced uptime and response-time analytics.
- Configurable retry policies and monitoring intervals.
- Improved incident timelines and reporting.
- Multi-region API monitoring.
- Advanced monitoring and performance optimization.
- Public service status pages.

## 📊 Project Status

**Status: Planning & Initial Development**

This project is being developed incrementally, with a focus on understanding the underlying concepts, software architecture, and engineering decisions rather than simply implementing features.

More features and documentation will be added as development progresses.

## 👨‍💻 Author

**Yuvraj Raghuwanshi**

- GitHub: [@yuvraj26600](https://github.com/yuvraj26600)

---

_Built with a focus on learning, problem-solving, and practical software engineering._
