// <reference types="vite/client" />

type SuiID = {
    id: string;
}

type Dashboard = {
    id: SuiID;
    proposal_ids: string[];
};

type ProposalStatus = 'Active' | 'Delisted';

type Proposal = {
    id: SuiID;
    title: string;
    description: string;
    voted_yes_count: number;
    voted_no_count: number;
    expiration: number;
    creator: string;
    status: {
        type: string;
        variant: ProposalStatus;
    };
    voters: {
        type: string;
        fields: {
            id: {
                id: string;
            };
            size: string;
        };
    };
}

type ToastType = 'success' | 'error' | 'warning' | 'info';

type Toast = {
    id: string;
    message: string;
    type: ToastType;
    duration?: number;
    icon?: string;
    isLoading?: boolean;
}

type ToastContextType = {
    toasts: Toast[];
    showToast: (params: {
        message: string;
        type: ToastType;
        duration?: number;
        icon?: string;
        isLoading?: boolean;
        dismissPrevious?: boolean;
    }) => string;
    removeToast: (id: string) => void;
}

type VoteNft = {
    id: SuiID;
    proposal_id: string;
    name: string;
    description: string;
    url: string;
}

type NewVoteEvent = {
    proposal_id: string;
    voter: string;
    voted_yes: boolean;
}