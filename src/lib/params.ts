type SearchParam<T> = Record<keyof T, string | string[] | undefined>;

/**
 * ### Route Params
 * Params for a nextjs route. This needs awaited in (default) server routes
 * @see https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes#example
 * @example
 * ```tsx
 * type Params = {
 *   company: string;
 * }
 *
 * export default async function Page({ params }: RouteParams<Params>) {
 *   const company = (await params).company;
 *
 *   return <div>Hello, {company}!</div>;
 * }
 * ```
 */
export type RouteParams<T> = Partial<{
  params: Promise<T>;
  searchParams: Promise<SearchParam<T>>;
}>;

/** Default Nextjs error props */
export type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};
