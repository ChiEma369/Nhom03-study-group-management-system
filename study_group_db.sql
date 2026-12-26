
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,

    full_name VARCHAR(255),
    email VARCHAR(255),
    student_code VARCHAR(50),

    looking_for_group BOOLEAN DEFAULT FALSE,
    avatar_url TEXT,
    major VARCHAR(255),
    year_of_study INTEGER,

    bio TEXT,
    skills TEXT[],
    interests TEXT[],
    group_goal TEXT,

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 1. STUDY_GROUPS
CREATE TABLE public.study_groups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE RESTRICT,
    created_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    status VARCHAR(50) DEFAULT 'active',
    max_members INTEGER DEFAULT 10,
    learning_objectives TEXT,
    learning_content TEXT,
    group_rules TEXT,
    activity_plan TEXT,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,

    CONSTRAINT chk_max_members CHECK (max_members > 0)
);

-- 2. GROUP_MEMBERS
CREATE TABLE public.group_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id UUID NOT NULL REFERENCES public.study_groups(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    role VARCHAR(50) DEFAULT 'member',
    status VARCHAR(50) DEFAULT 'active',
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    left_at TIMESTAMPTZ,

    CONSTRAINT uq_group_member UNIQUE (group_id, user_id)
);

-- 3. JOIN_REQUESTS
CREATE TABLE public.join_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id UUID NOT NULL REFERENCES public.study_groups(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    status VARCHAR(50) DEFAULT 'pending',
    reviewed_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ
);

-- 4. INVITATIONS
CREATE TABLE public.invitations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id UUID NOT NULL REFERENCES public.study_groups(id) ON DELETE CASCADE,
    invitee_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    invited_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    approved_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    status VARCHAR(50) DEFAULT 'pending',
    rejected_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    rejection_stage VARCHAR(50),
    message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    responded_at TIMESTAMPTZ
);

CREATE INDEX idx_study_groups_subject ON public.study_groups(subject_id);
CREATE INDEX idx_study_groups_creator ON public.study_groups(created_by);
CREATE INDEX idx_group_members_user ON public.group_members(user_id);
CREATE INDEX idx_join_requests_group ON public.join_requests(group_id);
CREATE INDEX idx_join_requests_user ON public.join_requests(user_id);
CREATE INDEX idx_invitations_invitee ON public.invitations(invitee_id);
