import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchShopInfoById, fetchShops, TSHopParams, updateShopStatus } from "../api/shopApi";
import { useShopStore } from "../store/shopStore";

const useShops = (shopId?: number) => {
  const { keyword, statusId } = useShopStore();
  const queryClient = useQueryClient();
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isLoadingShops,
    isError: isErrorShops,
    error: errorShops,
  } = useInfiniteQuery({
    queryKey: ["shops", { keyword, statusId }] as [string, TSHopParams],
    initialPageParam: 1,
    queryFn: ({ pageParam, queryKey }) => { 
      return fetchShops(pageParam, queryKey[1])
    },
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || !lastPage.data) return undefined;
      const totalFetched = allPages.reduce((sum, page) => sum + (page.data?.length || 0), 0);
      return totalFetched < lastPage.total ? allPages.length + 1 : undefined;
    }
  });

  const {
    data: shopData,
    isLoading: isLoadingShop,
    isError: isErrorShop,
    isSuccess: isSuccessShop,
    error: errorShop,
  } = useQuery({
      queryKey: ["shop", shopId],
      queryFn: () => fetchShopInfoById(shopId!),
      enabled: !!shopId, // Only fetch shop by ID if shopId is provided
  });

  const {
    mutate: updateShopStatusMn,
    isError: isErrorUpdatingShop,
    error: errorUpdatingShop,
  } = useMutation({
    mutationFn: async ({ shopId, status, cb }: { shopId: number, status: any, cb?: () => void }) => {
      await updateShopStatus(shopId, status.id);
      cb?.();
    },
    onSuccess: () => {
      if (shopId) {
        queryClient.invalidateQueries({ queryKey: ["shop", shopId] });
      }
    },
  });


  return {
    shops: data?.pages.flatMap((page: any) => page?.data) || [],
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isLoadingShops || isLoadingShop,
    isError: isErrorShops || isErrorShop,
    isSuccess: isSuccessShop,
    error: errorShops || errorShop,
    shop: isSuccessShop ? shopData : null,

    updateShopStatusMn,
    isErrorUpdatingShop,
    errorUpdatingShop,
  };
};

export default useShops;