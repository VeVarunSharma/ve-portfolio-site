'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader } from '@/components/ui/card';
import { cn } from '@/utils/date.utils';
import { motion } from 'framer-motion';
import { ChevronRightIcon } from 'lucide-react';
import Link from 'next/link';
import * as React from 'react';

export interface ResumeRole {
    title: string;
    period: string;
    badges?: readonly string[];
    description?: string;
}

interface ResumeCardProps {
    logoUrl: string;
    altText: string;
    title: string;
    subtitle?: string;
    href?: string;
    badges?: readonly string[];
    period: string;
    description?: string;
    roles?: readonly ResumeRole[];
}
export const ResumeCard = ({ logoUrl, altText, title, subtitle, href, badges, period, description, roles }: ResumeCardProps) => {
    const [isExpanded, setIsExpanded] = React.useState(false);
    const [expandedRoles, setExpandedRoles] = React.useState<Record<number, boolean>>({});

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        if (description) {
            e.preventDefault();
            setIsExpanded(!isExpanded);
        }
    };

    const toggleRole = (index: number) => {
        setExpandedRoles((prev) => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    if (roles && roles.length > 0) {
        const avatar = (
            <Avatar className="border size-12 m-auto bg-muted-background dark:bg-foreground">
                <AvatarImage src={logoUrl} alt={altText} className="object-contain" />
                <AvatarFallback>{altText[0]}</AvatarFallback>
            </Avatar>
        );

        return (
            <Card className="flex">
                <div className="flex-none">
                    {href ? (
                        <Link href={href} target="_blank" rel="noopener noreferrer" className="block" aria-hidden="true" tabIndex={-1}>
                            {avatar}
                        </Link>
                    ) : (
                        avatar
                    )}
                </div>
                <div className="flex-grow ml-4 flex flex-col">
                    <CardHeader>
                        <div className="flex items-center justify-between gap-x-2 text-base">
                            <h3 className="inline-flex flex-wrap items-center gap-1.5 font-semibold leading-none text-xs sm:text-sm">
                                {href ? (
                                    <Link href={href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                        {title}
                                    </Link>
                                ) : (
                                    title
                                )}
                                {badges && badges.length > 0 && (
                                    <span className="inline-flex flex-wrap gap-1">
                                        {badges.map((badge, index) => (
                                            <Badge variant="secondary" className="align-middle text-xs" key={index}>
                                                {badge}
                                            </Badge>
                                        ))}
                                    </span>
                                )}
                            </h3>
                            <div className="text-xs sm:text-sm tabular-nums text-muted-foreground text-right shrink-0">{period}</div>
                        </div>
                    </CardHeader>
                    <ol className="relative mt-3 space-y-3">
                        {roles.map((role, index) => {
                            const isRoleExpanded = Boolean(expandedRoles[index]);
                            const isLast = index === roles.length - 1;
                            const roleContent = (
                                <>
                                    <span className="inline-flex flex-wrap items-center gap-1.5 font-sans text-xs sm:text-sm font-medium leading-snug">
                                        <span>{role.title}</span>
                                        {role.badges && role.badges.length > 0 && (
                                            <span className="inline-flex flex-wrap gap-1">
                                                {role.badges.map((badge, badgeIndex) => (
                                                    <Badge variant="secondary" className="align-middle text-[10px] px-1.5 py-0" key={badgeIndex}>
                                                        {badge}
                                                    </Badge>
                                                ))}
                                            </span>
                                        )}
                                        {role.description && (
                                            <ChevronRightIcon
                                                className={cn(
                                                    'size-3.5 shrink-0 text-muted-foreground transition-transform duration-300 ease-out group-hover/role:translate-x-0.5',
                                                    isRoleExpanded ? 'rotate-90' : 'rotate-0'
                                                )}
                                            />
                                        )}
                                    </span>
                                    <span className="text-xs tabular-nums text-muted-foreground text-right shrink-0">{role.period}</span>
                                </>
                            );

                            return (
                                <li key={`${role.title}-${role.period}`} className="relative pl-5">
                                    {!isLast && <span aria-hidden="true" className="absolute left-[3.5px] top-3 -bottom-3 w-px bg-border" />}
                                    <span
                                        aria-hidden="true"
                                        className={cn(
                                            'absolute left-0 top-1.5 size-2 rounded-full',
                                            index === 0 ? 'bg-foreground ring-2 ring-foreground/20' : 'bg-muted-foreground/50'
                                        )}
                                    />
                                    {role.description ? (
                                        <button
                                            type="button"
                                            onClick={() => toggleRole(index)}
                                            aria-expanded={isRoleExpanded}
                                            className="group/role flex w-full items-start justify-between gap-x-2 text-left cursor-pointer"
                                        >
                                            {roleContent}
                                        </button>
                                    ) : (
                                        <div className="flex w-full items-start justify-between gap-x-2">{roleContent}</div>
                                    )}
                                    {role.description && (
                                        <motion.div
                                            initial={false}
                                            animate={{
                                                opacity: isRoleExpanded ? 1 : 0,
                                                height: isRoleExpanded ? 'auto' : 0
                                            }}
                                            transition={{
                                                duration: 0.7,
                                                ease: [0.16, 1, 0.3, 1]
                                            }}
                                            className="overflow-hidden"
                                            aria-hidden={!isRoleExpanded}
                                        >
                                            <div className="pt-2 text-xs sm:text-sm whitespace-pre-line">{role.description}</div>
                                        </motion.div>
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </Card>
        );
    }

    return (
        <Link href={href || '#'} className="block cursor-pointer" onClick={handleClick} target="_blank">
            <Card className="flex">
                <div className="flex-none">
                    <Avatar className="border size-12 m-auto bg-muted-background dark:bg-foreground">
                        <AvatarImage src={logoUrl} alt={altText} className="object-contain" />
                        <AvatarFallback>{altText[0]}</AvatarFallback>
                    </Avatar>
                </div>
                <div className="flex-grow ml-4 items-center flex-col group">
                    <CardHeader>
                        <div className="flex items-center justify-between gap-x-2 text-base">
                            <h3 className="inline-flex items-center justify-center gap-x-1.5 font-semibold leading-none text-xs sm:text-sm">
                                {title}
                                {badges && badges.length > 0 && (
                                    <span className="inline-flex gap-x-1">
                                        {badges.map((badge, index) => (
                                            <Badge variant="secondary" className="align-middle text-xs" key={index}>
                                                {badge}
                                            </Badge>
                                        ))}
                                    </span>
                                )}
                                <ChevronRightIcon
                                    className={cn(
                                        'size-4 translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100',
                                        isExpanded ? 'rotate-90' : 'rotate-0'
                                    )}
                                />
                            </h3>
                            <div className="text-xs sm:text-sm tabular-nums text-muted-foreground text-right">{period}</div>
                        </div>
                        {subtitle && <div className="font-sans text-xs">{subtitle}</div>}
                    </CardHeader>
                    {description && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{
                                opacity: isExpanded ? 1 : 0,

                                height: isExpanded ? 'auto' : 0
                            }}
                            transition={{
                                duration: 0.7,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                            className="overflow-hidden"
                            aria-hidden={!isExpanded}
                        >
                            <div className="pt-2 text-xs sm:text-sm whitespace-pre-line">{description}</div>
                        </motion.div>
                    )}
                </div>
            </Card>
        </Link>
    );
};
