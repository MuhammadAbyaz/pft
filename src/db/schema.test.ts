import { describe, expect, it } from 'vitest'

import { auditColumns, roleEnum } from './schema'

describe('auditColumns', () => {
  it('defines the four NFR-4 audit fields on every domain table', () => {
    expect(Object.keys(auditColumns)).toEqual([
      'createdAt',
      'updatedAt',
      'createdBy',
      'updatedBy',
    ])
  })
})

describe('roleEnum', () => {
  it('exposes the FR-2.4 RBAC roles the auth stub will authorize against', () => {
    expect(roleEnum.enumValues).toEqual(['viewer', 'editor', 'admin'])
  })
})
