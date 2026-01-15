import {ReloadOutlined} from '@ant-design/icons';
import {Button, Card, Col, Form, Input, Row, Select, Switch, Tooltip} from 'antd';

import {getSessionInfo} from '../../../utils/attaching-to-session.js';
import builderStyles from '../SessionBuilder.module.css';
import styles from './AttachToSession.module.css';

const AttachToSession = ({
  serverType,
  attachSessId,
  setAttachSessId,
  runningAppiumSessions,
  getRunningSessions,
  isManualSessionIdEntry,
  setManualSessionIdEntry,
  manualAttachPlatform,
  setManualAttachPlatform,
  t,
}) => (
  <Form>
    <Form.Item>
      <Card>
        <p className={builderStyles.localDesc}>
          {t('connectToExistingSessionInstructions')}
          <br />
          {isManualSessionIdEntry
            ? t('enterSessionIdAndPlatformManually')
            : t('selectSessionIDInDropdown')}
        </p>
      </Card>
    </Form.Item>
    <Form.Item label={t('manualSessionIdEntry')}>
      <Switch
        checked={isManualSessionIdEntry}
        onChange={(checked) => setManualSessionIdEntry(checked)}
      />
    </Form.Item>
    {isManualSessionIdEntry ? (
      <>
        <Form.Item label={t('sessionId')}>
          <Input
            placeholder={t('enterYourSessionId')}
            value={attachSessId || ''}
            onChange={(e) => setAttachSessId(e.target.value)}
          />
        </Form.Item>
        <Form.Item label={t('platformType')}>
          <Select
            placeholder={t('selectPlatform')}
            value={manualAttachPlatform || undefined}
            onChange={(value) => setManualAttachPlatform(value)}
          >
            <Select.Option value="Android">{t('Android')}</Select.Option>
            <Select.Option value="iOS">{t('iOS')}</Select.Option>
          </Select>
        </Form.Item>
      </>
    ) : (
      <Form.Item>
        <Row>
          <Col span={23}>
            <Select
              showSearch
              notFoundContent={t('noResultsFound')}
              placeholder={t('enterYourSessionId')}
              value={attachSessId || undefined}
              onChange={(value) => setAttachSessId(value)}
            >
              {runningAppiumSessions
                .slice()
                .reverse()
                .map((session) => (
                  // list is reversed in order to place the most recent sessions at the top
                  // slice() is added because reverse() mutates the original array
                  <Select.Option key={session.id} value={session.id}>
                    <div>{getSessionInfo(session, serverType)}</div>
                  </Select.Option>
                ))}
            </Select>
          </Col>
          <Col span={1}>
            <Tooltip title={t('Reload')}>
              <Button
                className={styles.btnReload}
                onClick={getRunningSessions}
                icon={<ReloadOutlined />}
              />
            </Tooltip>
          </Col>
        </Row>
      </Form.Item>
    )}
  </Form>
);

export default AttachToSession;
