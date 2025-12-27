# VALIDA - Backend Schema & API Specification

---

## Database Schema (PostgreSQL)

### Core Entities

#### 1. users
Primary user accounts

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  persona VARCHAR(50), -- 'business_owner', 'content_creator', 'ugc_creator'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_login_at TIMESTAMP,
  email_verified BOOLEAN DEFAULT FALSE,
  status VARCHAR(50) DEFAULT 'active' -- 'active', 'inactive', 'suspended'
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_status ON users(status);
```

---

#### 2. workspaces
Multi-tenant workspace management

```sql
CREATE TABLE workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  brand_name VARCHAR(255),
  industry VARCHAR(100),
  website VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  settings JSONB DEFAULT '{}', -- Flexible settings storage
  subscription_tier VARCHAR(50) DEFAULT 'free', -- 'free', 'pro', 'enterprise'
  subscription_status VARCHAR(50) DEFAULT 'active' -- 'active', 'trial', 'expired', 'canceled'
);

CREATE INDEX idx_workspaces_owner ON workspaces(owner_id);
```

---

#### 3. workspace_members
Team collaboration

```sql
CREATE TABLE workspace_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(50) DEFAULT 'member', -- 'owner', 'admin', 'member', 'viewer'
  invited_by UUID REFERENCES users(id),
  invited_at TIMESTAMP DEFAULT NOW(),
  joined_at TIMESTAMP,
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'active', 'inactive'
  UNIQUE(workspace_id, user_id)
);

CREATE INDEX idx_workspace_members_workspace ON workspace_members(workspace_id);
CREATE INDEX idx_workspace_members_user ON workspace_members(user_id);
```

---

#### 4. customers
Target audience / customer profiles

```sql
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  email VARCHAR(255),
  name VARCHAR(255),
  segment VARCHAR(100), -- e.g., 'early_adopter', 'power_user', 'churned'
  tags TEXT[], -- Array of tags
  metadata JSONB DEFAULT '{}', -- Custom fields
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_interaction_at TIMESTAMP,
  total_interactions INT DEFAULT 0,
  avg_satisfaction DECIMAL(3,2), -- Average CSAT score
  nps_score INT, -- Last NPS score (0-10)
  churn_risk VARCHAR(50) DEFAULT 'low' -- 'low', 'medium', 'high'
);

CREATE INDEX idx_customers_workspace ON customers(workspace_id);
CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_customers_segment ON customers(segment);
CREATE INDEX idx_customers_churn_risk ON customers(churn_risk);
```

---

#### 5. experiments
Validation tests (Idea Sprint, Interview, Landing Test, Price Test)

```sql
CREATE TABLE experiments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  created_by UUID NOT NULL REFERENCES users(id),
  
  -- Basic info
  type VARCHAR(50) NOT NULL, -- 'idea_sprint', 'interview', 'landing_test', 'price_test'
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'draft', -- 'draft', 'active', 'completed', 'archived'
  
  -- Idea Validation Sprint specific
  target_customer VARCHAR(255),
  problem_statement TEXT,
  hypothesis TEXT,
  test_method VARCHAR(50), -- 'survey', 'dm', 'landing', 'interview'
  
  -- Success criteria
  success_criteria JSONB, -- Flexible structure for different types
  target_responses INT DEFAULT 20,
  test_duration_days INT DEFAULT 7,
  
  -- Decision framework
  decision VARCHAR(50), -- 'proceed', 'refine', 'pause'
  decision_rationale TEXT,
  decided_at TIMESTAMP,
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  
  -- Stats
  total_responses INT DEFAULT 0,
  response_rate DECIMAL(5,2)
);

CREATE INDEX idx_experiments_workspace ON experiments(workspace_id);
CREATE INDEX idx_experiments_created_by ON experiments(created_by);
CREATE INDEX idx_experiments_type ON experiments(type);
CREATE INDEX idx_experiments_status ON experiments(status);
```

---

#### 6. assets
Generated content (survey questions, scripts, landing copy)

```sql
CREATE TABLE assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  experiment_id UUID NOT NULL REFERENCES experiments(id) ON DELETE CASCADE,
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  
  type VARCHAR(50) NOT NULL, -- 'survey', 'dm_script', 'interview_script', 'landing_copy'
  title VARCHAR(255),
  content JSONB NOT NULL, -- Flexible structure for different asset types
  
  -- For surveys
  questions JSONB, -- Array of question objects
  
  -- For scripts
  variants JSONB, -- Array of script variants
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  version INT DEFAULT 1
);

CREATE INDEX idx_assets_experiment ON assets(experiment_id);
CREATE INDEX idx_assets_workspace ON assets(workspace_id);
CREATE INDEX idx_assets_type ON assets(type);
```

---

#### 7. responses
Customer responses to experiments

```sql
CREATE TABLE responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  experiment_id UUID REFERENCES experiments(id) ON DELETE SET NULL,
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  
  -- Source
  source VARCHAR(50) NOT NULL, -- 'survey', 'interview', 'direct_message', 'email', 'manual'
  channel VARCHAR(50), -- 'email', 'in_app', 'sms', 'social'
  
  -- Content
  content TEXT NOT NULL,
  structured_data JSONB, -- For survey responses with specific questions
  
  -- Sentiment & tags
  sentiment VARCHAR(50), -- 'positive', 'neutral', 'negative'
  tags TEXT[], -- Array of tags
  auto_tags TEXT[], -- System-generated tags
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  responded_at TIMESTAMP DEFAULT NOW(),
  processed BOOLEAN DEFAULT FALSE,
  
  -- Relations
  linked_feedback_id UUID REFERENCES feedback(id),
  converted_to_backlog BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_responses_workspace ON responses(workspace_id);
CREATE INDEX idx_responses_experiment ON responses(experiment_id);
CREATE INDEX idx_responses_customer ON responses(customer_id);
CREATE INDEX idx_responses_source ON responses(source);
CREATE INDEX idx_responses_processed ON responses(processed);
CREATE INDEX idx_responses_created_at ON responses(created_at DESC);
```

---

#### 8. feedback
Collected customer feedback (separate from experiment responses)

```sql
CREATE TABLE feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  
  -- Source
  source VARCHAR(50) NOT NULL, -- 'direct_message', 'support_ticket', 'social', 'survey', 'other'
  content TEXT NOT NULL,
  
  -- Categorization
  category VARCHAR(50), -- 'bug', 'feature', 'pricing', 'onboarding', 'content', 'other'
  subcategory VARCHAR(100),
  sentiment VARCHAR(50), -- 'positive', 'neutral', 'negative'
  tags TEXT[],
  
  -- Priority
  priority_score INT, -- Calculated: (impact × frequency) / effort
  impact VARCHAR(50), -- 'high', 'medium', 'low'
  frequency VARCHAR(50), -- 'always', 'often', 'sometimes', 'rarely'
  
  -- Status
  status VARCHAR(50) DEFAULT 'new', -- 'new', 'tagged', 'triaged', 'converted', 'resolved', 'archived'
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  resolved_at TIMESTAMP,
  
  -- Relations
  converted_to_backlog_id UUID REFERENCES backlog_items(id),
  assigned_to UUID REFERENCES users(id)
);

CREATE INDEX idx_feedback_workspace ON feedback(workspace_id);
CREATE INDEX idx_feedback_customer ON feedback(customer_id);
CREATE INDEX idx_feedback_category ON feedback(category);
CREATE INDEX idx_feedback_status ON feedback(status);
CREATE INDEX idx_feedback_priority_score ON feedback(priority_score DESC);
CREATE INDEX idx_feedback_created_at ON feedback(created_at DESC);
```

---

#### 9. insights
Extracted themes and patterns from feedback

```sql
CREATE TABLE insights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  
  -- Theme
  theme VARCHAR(255) NOT NULL,
  theme_type VARCHAR(50), -- 'pain', 'delight', 'feature_request', 'objection'
  description TEXT,
  
  -- Evidence
  evidence_count INT DEFAULT 0, -- Number of feedback items supporting this
  evidence_links UUID[], -- Array of feedback/response IDs
  
  -- Sentiment
  avg_sentiment DECIMAL(3,2), -- -1 to +1
  sentiment_distribution JSONB, -- {positive: X, neutral: Y, negative: Z}
  
  -- Impact
  frequency INT, -- How often mentioned
  impact_score DECIMAL(5,2), -- Calculated impact
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_seen_at TIMESTAMP,
  status VARCHAR(50) DEFAULT 'active' -- 'active', 'resolved', 'archived'
);

CREATE INDEX idx_insights_workspace ON insights(workspace_id);
CREATE INDEX idx_insights_theme_type ON insights(theme_type);
CREATE INDEX idx_insights_impact_score ON insights(impact_score DESC);
CREATE INDEX idx_insights_frequency ON insights(frequency DESC);
```

---

#### 10. backlog_items
Prioritized improvement backlog

```sql
CREATE TABLE backlog_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  
  -- Content
  title VARCHAR(255) NOT NULL,
  description TEXT,
  acceptance_criteria TEXT[],
  
  -- Priority scoring
  impact VARCHAR(50), -- 'high', 'medium', 'low'
  impact_score INT, -- 1-10
  frequency VARCHAR(50), -- 'always', 'often', 'sometimes', 'rarely'
  frequency_score INT, -- 1-10
  effort VARCHAR(50), -- 'small', 'medium', 'large'
  effort_score INT, -- 1-10
  priority_score INT, -- Calculated: (impact_score × frequency_score) / effort_score
  
  -- Status
  status VARCHAR(50) DEFAULT 'todo', -- 'todo', 'in_progress', 'done', 'archived'
  
  -- Relations
  linked_feedback UUID[], -- Array of feedback IDs
  linked_insights UUID[], -- Array of insight IDs
  created_from_feedback_id UUID REFERENCES feedback(id),
  assigned_to UUID REFERENCES users(id),
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  
  -- Follow-up
  follow_up_survey_sent BOOLEAN DEFAULT FALSE,
  follow_up_survey_id UUID REFERENCES satisfaction_surveys(id)
);

CREATE INDEX idx_backlog_workspace ON backlog_items(workspace_id);
CREATE INDEX idx_backlog_status ON backlog_items(status);
CREATE INDEX idx_backlog_priority_score ON backlog_items(priority_score DESC);
CREATE INDEX idx_backlog_assigned_to ON backlog_items(assigned_to);
```

---

#### 11. satisfaction_metrics
CSAT, NPS, CES tracking

```sql
CREATE TABLE satisfaction_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  
  -- Metric type
  metric_type VARCHAR(50) NOT NULL, -- 'csat', 'nps', 'ces'
  
  -- Scores
  score INT NOT NULL, -- CSAT: 1-5, NPS: 0-10, CES: 1-5
  score_label VARCHAR(50), -- For NPS: 'detractor', 'passive', 'promoter'
  
  -- Context
  context VARCHAR(100), -- 'post_purchase', 'post_support', 'quarterly', 'post_onboarding'
  comment TEXT,
  
  -- Metadata
  sent_at TIMESTAMP,
  responded_at TIMESTAMP DEFAULT NOW(),
  channel VARCHAR(50), -- 'email', 'in_app', 'sms'
  
  -- Relations
  related_experiment_id UUID REFERENCES experiments(id),
  related_backlog_item_id UUID REFERENCES backlog_items(id),
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_satisfaction_workspace ON satisfaction_metrics(workspace_id);
CREATE INDEX idx_satisfaction_customer ON satisfaction_metrics(customer_id);
CREATE INDEX idx_satisfaction_metric_type ON satisfaction_metrics(metric_type);
CREATE INDEX idx_satisfaction_responded_at ON satisfaction_metrics(responded_at DESC);
```

---

#### 12. satisfaction_surveys
Survey campaigns for CSAT/NPS/CES

```sql
CREATE TABLE satisfaction_surveys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  created_by UUID NOT NULL REFERENCES users(id),
  
  -- Survey config
  survey_type VARCHAR(50) NOT NULL, -- 'csat', 'nps', 'ces', 'custom'
  title VARCHAR(255),
  context VARCHAR(100),
  questions JSONB,
  
  -- Targeting
  target_segment VARCHAR(100), -- 'all', 'active_users', 'churned', custom segment
  target_customer_ids UUID[], -- Specific customers
  
  -- Scheduling
  send_method VARCHAR(50) DEFAULT 'manual', -- 'manual', 'scheduled', 'triggered'
  scheduled_at TIMESTAMP,
  trigger_event VARCHAR(100), -- e.g., 'post_purchase', 'after_support_ticket'
  
  -- Status
  status VARCHAR(50) DEFAULT 'draft', -- 'draft', 'scheduled', 'sent', 'completed'
  sent_count INT DEFAULT 0,
  response_count INT DEFAULT 0,
  response_rate DECIMAL(5,2),
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  sent_at TIMESTAMP,
  completed_at TIMESTAMP
);

CREATE INDEX idx_satisfaction_surveys_workspace ON satisfaction_surveys(workspace_id);
CREATE INDEX idx_satisfaction_surveys_status ON satisfaction_surveys(status);
CREATE INDEX idx_satisfaction_surveys_survey_type ON satisfaction_surveys(survey_type);
```

---

#### 13. notifications
In-app notifications

```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Content
  type VARCHAR(50) NOT NULL, -- 'experiment_complete', 'response_received', 'insight_generated', etc.
  title VARCHAR(255) NOT NULL,
  message TEXT,
  action_url VARCHAR(255),
  
  -- Status
  read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMP,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  metadata JSONB DEFAULT '{}'
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);
```

---

#### 14. activity_log
Audit trail

```sql
CREATE TABLE activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  
  -- Activity
  action VARCHAR(100) NOT NULL, -- 'experiment.created', 'feedback.tagged', 'backlog.updated'
  entity_type VARCHAR(50), -- 'experiment', 'feedback', 'backlog_item'
  entity_id UUID,
  
  -- Details
  details JSONB,
  ip_address INET,
  user_agent TEXT,
  
  -- Timestamp
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_activity_log_workspace ON activity_log(workspace_id);
CREATE INDEX idx_activity_log_user ON activity_log(user_id);
CREATE INDEX idx_activity_log_entity ON activity_log(entity_type, entity_id);
CREATE INDEX idx_activity_log_created_at ON activity_log(created_at DESC);
```

---

## API Endpoints

Base URL: `/api/v1`

### Authentication

#### POST /auth/signup
Register new user
```json
Request:
{
  "email": "user@example.com",
  "password": "secure_password",
  "full_name": "John Doe",
  "persona": "business_owner"
}

Response: 201
{
  "user": { "id": "uuid", "email": "...", ... },
  "token": "jwt_token"
}
```

#### POST /auth/signin
Sign in
```json
Request:
{
  "email": "user@example.com",
  "password": "password"
}

Response: 200
{
  "user": { ... },
  "token": "jwt_token"
}
```

#### POST /auth/signout
Sign out (invalidate token)

#### POST /auth/forgot-password
Request password reset

---

### Workspaces

#### GET /workspaces
List user's workspaces

#### POST /workspaces
Create new workspace
```json
Request:
{
  "name": "My Business",
  "brand_name": "ACME Inc",
  "industry": "SaaS"
}
```

#### GET /workspaces/:id
Get workspace details

#### PATCH /workspaces/:id
Update workspace

#### DELETE /workspaces/:id
Delete workspace

---

### Experiments

#### GET /experiments
List all experiments for workspace
Query params: `?status=active&type=idea_sprint&limit=20&offset=0`

#### POST /experiments
Create new experiment
```json
Request:
{
  "type": "idea_sprint",
  "title": "Validate productivity tool",
  "target_customer": "Small business owners",
  "problem_statement": "Manual time tracking is tedious",
  "hypothesis": "Will pay $10/month for automated solution",
  "test_method": "survey",
  "target_responses": 30,
  "test_duration_days": 7
}

Response: 201
{
  "experiment": { "id": "uuid", ... },
  "assets": { /* generated survey questions */ }
}
```

#### GET /experiments/:id
Get experiment details

#### PATCH /experiments/:id
Update experiment

#### POST /experiments/:id/complete
Mark experiment as complete
```json
Request:
{
  "decision": "proceed",
  "decision_rationale": "30% said yes, clear demand"
}
```

#### DELETE /experiments/:id
Delete/archive experiment

---

### Assets

#### GET /assets
List assets for workspace
Query params: `?experiment_id=uuid&type=survey`

#### POST /assets
Create asset (usually auto-generated with experiment)

#### GET /assets/:id
Get asset details

#### PATCH /assets/:id
Update asset content

---

### Responses

#### GET /responses
List all responses
Query params: `?experiment_id=uuid&source=survey&processed=false&limit=20&offset=0`

#### POST /responses
Record new response
```json
Request:
{
  "experiment_id": "uuid",
  "customer_id": "uuid", // optional
  "source": "survey",
  "content": "Full text response",
  "structured_data": {
    "question_1": "Yes",
    "question_2": "Would pay $10-20"
  }
}
```

#### GET /responses/:id
Get response details

#### PATCH /responses/:id
Update response (add tags, link to feedback)

#### POST /responses/:id/convert-to-backlog
Convert response to backlog item

---

### Feedback

#### GET /feedback
List all feedback
Query params: `?category=bug&status=new&priority_score[gte]=70&limit=20&offset=0`

#### POST /feedback
Create feedback
```json
Request:
{
  "source": "direct_message",
  "content": "Onboarding is confusing on mobile",
  "customer_id": "uuid", // optional
  "category": "onboarding", // optional, can be auto-tagged
  "tags": ["mobile", "ux"]
}

Response: 201
{
  "feedback": { "id": "uuid", ... },
  "suggested_tags": ["onboarding", "bug", "mobile"],
  "suggested_category": "onboarding"
}
```

#### GET /feedback/:id
Get feedback details

#### PATCH /feedback/:id
Update feedback (add tags, change status, assign priority scores)

#### POST /feedback/:id/convert-to-backlog
Convert to backlog item

---

### Insights

#### GET /insights
List all insights
Query params: `?theme_type=pain&status=active&sort=impact_score`

#### POST /insights/generate
Trigger insight generation from feedback
```json
Request:
{
  "date_range": {
    "start": "2024-01-01",
    "end": "2024-03-31"
  },
  "include_sources": ["feedback", "responses"]
}

Response: 200
{
  "insights": [
    {
      "theme": "Onboarding confusion",
      "theme_type": "pain",
      "frequency": 12,
      "impact_score": 85,
      "evidence_count": 12,
      "avg_sentiment": -0.6
    },
    ...
  ]
}
```

#### GET /insights/:id
Get insight details with evidence

---

### Backlog

#### GET /backlog
List backlog items
Query params: `?status=todo&sort=priority_score&limit=20&offset=0`

#### POST /backlog
Create backlog item
```json
Request:
{
  "title": "Fix mobile onboarding flow",
  "description": "Make onboarding clearer on mobile devices",
  "impact": "high",
  "impact_score": 9,
  "frequency": "often",
  "frequency_score": 8,
  "effort": "small",
  "effort_score": 3,
  "acceptance_criteria": [
    "Clear starting point on mobile",
    "Step-by-step guidance",
    "No technical errors"
  ],
  "linked_feedback": ["uuid1", "uuid2"]
}

Response: 201
{
  "backlog_item": {
    "id": "uuid",
    "priority_score": 72, // Calculated: (9 × 8) / 3 = 24, normalized to 0-100
    ...
  }
}
```

#### GET /backlog/:id
Get item details

#### PATCH /backlog/:id
Update item

#### POST /backlog/:id/update-status
Update status
```json
Request:
{
  "status": "done"
}
```

#### POST /backlog/:id/create-follow-up
Create follow-up satisfaction survey

---

### Satisfaction

#### GET /satisfaction/metrics
Get aggregated satisfaction metrics
```json
Response: 200
{
  "period": "last_30_days",
  "csat": {
    "avg_score": 4.2,
    "satisfaction_rate": 0.78,
    "total_responses": 87,
    "change": 0.05
  },
  "nps": {
    "score": 42,
    "promoters": 0.45,
    "passives": 0.43,
    "detractors": 0.12,
    "change": -3
  },
  "ces": {
    "avg_score": 3.8,
    "easy_rate": 0.65,
    "total_responses": 54,
    "change": 0.02
  },
  "response_rate": 0.28
}
```

#### POST /satisfaction/metrics
Record satisfaction metric
```json
Request:
{
  "metric_type": "csat",
  "score": 5,
  "customer_id": "uuid",
  "context": "post_support",
  "comment": "Fast response, very helpful"
}
```

#### GET /satisfaction/insights
Get satisfaction insights
```json
Response: 200
{
  "dissatisfaction_drivers": [
    {
      "theme": "Onboarding confusion",
      "mentions": 12,
      "avg_csat": 2.8,
      "linked_feedback": [...]
    }
  ],
  "delight_moments": [
    {
      "theme": "Fast support response",
      "mentions": 15,
      "avg_csat": 4.8
    }
  ],
  "churn_risk": {
    "count": 4,
    "customers": [...]
  }
}
```

#### POST /satisfaction/surveys
Create satisfaction survey campaign

#### POST /satisfaction/surveys/:id/send
Send survey

---

### Customers

#### GET /customers
List customers
Query params: `?segment=active&churn_risk=high&limit=20&offset=0`

#### POST /customers
Create customer profile

#### GET /customers/:id
Get customer details

#### PATCH /customers/:id
Update customer

#### GET /customers/:id/history
Get customer interaction history

---

### Dashboard / Home

#### GET /dashboard
Get home dashboard data
```json
Response: 200
{
  "today_priority": {
    "type": "review_responses",
    "experiment_id": "uuid",
    "title": "Review 12 new survey responses",
    "action_url": "/validate/uuid"
  },
  "active_experiments": [
    {
      "id": "uuid",
      "title": "...",
      "type": "idea_sprint",
      "progress": 0.6,
      "responses": 18,
      "target": 30
    }
  ],
  "satisfaction_snapshot": {
    "csat": 4.2,
    "nps": 42,
    "response_rate": 0.28
  },
  "next_best_step": {
    "type": "complete_experiment",
    "title": "Make decision on productivity tool validation",
    "action_url": "/validate/uuid"
  }
}
```

---

### Analytics

#### GET /analytics/trends
Get trend data
Query params: `?metric=csat&period=30d&granularity=daily`

#### GET /analytics/reports
Generate custom report

---

### Integrations

#### GET /integrations
List available integrations

#### POST /integrations/:type/connect
Connect integration

#### DELETE /integrations/:type/disconnect
Disconnect integration

---

## API Response Formats

### Success Response
```json
{
  "data": { /* resource or array */ },
  "meta": {
    "timestamp": "2024-01-15T10:30:00Z",
    "request_id": "uuid"
  }
}
```

### Error Response
```json
{
  "error": {
    "code": "validation_error",
    "message": "Invalid input",
    "details": [
      {
        "field": "email",
        "message": "Email is required"
      }
    ]
  },
  "meta": {
    "timestamp": "2024-01-15T10:30:00Z",
    "request_id": "uuid"
  }
}
```

### Pagination
```json
{
  "data": [ /* items */ ],
  "meta": {
    "total": 150,
    "limit": 20,
    "offset": 40,
    "has_more": true
  }
}
```

---

## Authentication

All API requests (except `/auth/*`) require JWT token in header:
```
Authorization: Bearer <jwt_token>
```

Token payload:
```json
{
  "user_id": "uuid",
  "workspace_id": "uuid",
  "role": "owner",
  "exp": 1234567890
}
```

---

## Rate Limiting

- **Free tier**: 100 requests/minute
- **Pro tier**: 1000 requests/minute
- **Enterprise**: 10000 requests/minute

Response headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 87
X-RateLimit-Reset: 1234567890
```

---

## Webhooks (Future)

Webhook events:
- `experiment.completed`
- `response.received`
- `insight.generated`
- `backlog_item.created`
- `satisfaction.response_received`

---

## Data Retention

- **Active data**: Indefinite
- **Archived experiments**: 2 years
- **Activity logs**: 90 days (free), 1 year (pro), 3 years (enterprise)
- **Deleted data**: 30-day soft delete, then permanent

---

## Security

- **Encryption**: At-rest (AES-256), In-transit (TLS 1.3)
- **Password**: Bcrypt hashing
- **Sessions**: JWT with 24-hour expiry
- **2FA**: Optional (TOTP)
- **RBAC**: Workspace-level role-based access control
