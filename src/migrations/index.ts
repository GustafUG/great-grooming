import * as migration_20260928_082604_initial from './20260928_082604_initial';
import * as migration_20260928_151841_content_model from './20260928_151841_content_model';
import * as migration_20261004_165222_site_facts from './20261004_165222_site_facts';
import * as migration_20261004_173034_latest_end from './20261004_173034_latest_end';
import * as migration_20261004_205526_booking_request_id from './20261004_205526_booking_request_id';
import * as migration_20261004_222941_members_area from './20261004_222941_members_area';
import * as migration_20261216_163714_remove_example from './20261216_163714_remove_example';
import * as migration_20261219_101804_whats_included from './20261219_101804_whats_included';
import * as migration_20261219_133935_groomers from './20261219_133935_groomers';
import * as migration_20261219_235659_service_groomers from './20261219_235659_service_groomers';
import * as migration_20261224_133626_service_images from './20261224_133626_service_images';
import * as migration_20261224_144149_home_header_image from './20261224_144149_home_header_image';

export const migrations = [
  {
    up: migration_20260928_082604_initial.up,
    down: migration_20260928_082604_initial.down,
    name: '20260928_082604_initial',
  },
  {
    up: migration_20260928_151841_content_model.up,
    down: migration_20260928_151841_content_model.down,
    name: '20260928_151841_content_model',
  },
  {
    up: migration_20261004_165222_site_facts.up,
    down: migration_20261004_165222_site_facts.down,
    name: '20261004_165222_site_facts',
  },
  {
    up: migration_20261004_173034_latest_end.up,
    down: migration_20261004_173034_latest_end.down,
    name: '20261004_173034_latest_end',
  },
  {
    up: migration_20261004_205526_booking_request_id.up,
    down: migration_20261004_205526_booking_request_id.down,
    name: '20261004_205526_booking_request_id',
  },
  {
    up: migration_20261004_222941_members_area.up,
    down: migration_20261004_222941_members_area.down,
    name: '20261004_222941_members_area',
  },
  {
    up: migration_20261216_163714_remove_example.up,
    down: migration_20261216_163714_remove_example.down,
    name: '20261216_163714_remove_example',
  },
  {
    up: migration_20261219_101804_whats_included.up,
    down: migration_20261219_101804_whats_included.down,
    name: '20261219_101804_whats_included',
  },
  {
    up: migration_20261219_133935_groomers.up,
    down: migration_20261219_133935_groomers.down,
    name: '20261219_133935_groomers',
  },
  {
    up: migration_20261219_235659_service_groomers.up,
    down: migration_20261219_235659_service_groomers.down,
    name: '20261219_235659_service_groomers',
  },
  {
    up: migration_20261224_133626_service_images.up,
    down: migration_20261224_133626_service_images.down,
    name: '20261224_133626_service_images',
  },
  {
    up: migration_20261224_144149_home_header_image.up,
    down: migration_20261224_144149_home_header_image.down,
    name: '20261224_144149_home_header_image'
  },
];
