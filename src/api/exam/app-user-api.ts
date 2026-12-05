import request from "@/utils/request";

const APP_USER_BASE_URL = "/v1/app-users";

const AppUserAPI = {
  /** 获取注册用户分页列表 */
  getPage(queryParams: AppUserPageQuery) {
    return request<any, PageResult<AppUserVO[]>>({
      url: `${APP_USER_BASE_URL}/page`,
      method: "post",
      data: queryParams,
    });
  },

  /** 管理员手动验证用户邮箱 */
  verifyEmail(userId: number) {
    return request({
      url: `${APP_USER_BASE_URL}/${userId}/verify-email`,
      method: "put",
    });
  },

  /** 禁用/启用用户 */
  updateStatus(userId: number, status: 0 | 1) {
    return request({
      url: `${APP_USER_BASE_URL}/${userId}/status`,
      method: "put",
      data: { status },
    });
  },
};

export default AppUserAPI;

/** 注册用户查询参数 */
export interface AppUserPageQuery extends PageQuery {
  /** 关键字(昵称/邮箱) */
  keywords?: string;
  /** 邮箱是否验证 */
  emailVerified?: boolean;
  /** 按激活科目数量排序：asc 从少到多，desc 从多到少 */
  activatedSubjectOrder?: "asc" | "desc";
}

/** 注册用户VO */
export interface AppUserVO {
  /** 用户ID */
  id: number;
  /** 昵称 */
  nickname: string;
  /** 头像URL */
  avatar?: string;
  /** 邮箱 */
  email?: string;
  /** 邮箱是否验证 */
  emailVerified: boolean;
  /** 状态 0-禁用 1-正常 */
  status: number;
  /** 最后登录时间 */
  lastLoginAt?: string;
  /** 最后登录设备 */
  lastLoginDevice?: string;
  /** 最后登录IP */
  lastLoginIp?: string;
  /** 最后登录地区 */
  lastLoginRegion?: string;
  /** 语言偏好 */
  locale?: string;
  /** 已激活科目数（含已过期） */
  activatedSubjectCount?: number;
  /** 创建时间 */
  createTime: string;
  /** 更新时间 */
  updateTime?: string;
}
